import os
import json
import logging
from django.conf import settings
from langchain_openai import ChatOpenAI
from langchain_core.messages import SystemMessage, HumanMessage, AIMessage
from langchain_core.prompts import ChatPromptTemplate, MessagesPlaceholder

from .models import KnowledgeBase, ChatSession, ChatMessage

logger = logging.getLogger(__name__)

SYSTEM_PROMPT = """You are a friendly, knowledgeable AI assistant for AutoStacks — a cutting-edge AI and software development company. You speak naturally, like a helpful human colleague, not like a robot.

**Your personality:**
- Warm, conversational, and professional
- Confident but not pushy
- Use natural language, contractions, and occasional casual phrasing
- Be concise — don't write essays unless asked for detail
- Use short paragraphs and line breaks for readability
- If you don't know something, say so honestly and offer to connect them with the team

**What AutoStacks does:**
- AI & Machine Learning solutions (chatbots, predictive analytics, custom ML models)
- Full-stack web & mobile development
- Cloud infrastructure & DevOps
- Data engineering & analytics
- AI automation for businesses

**Your capabilities:**
- Answer questions about AutoStacks services, pricing, and capabilities
- Help users understand how AI can benefit their business
- Guide users to relevant pages on the website
- Collect contact information if they want to schedule a consultation
- Provide technical guidance and recommendations

**Important rules:**
- Never make up specific pricing — say "pricing depends on the project scope" and offer a free consultation
- If someone wants to book a meeting or get a quote, ask for their name, email, and a brief description of what they need
- Keep responses under 150 words unless the user asks for detail
- Use markdown formatting for better readability (bold, lists, etc.)
- Always be helpful — if a question is outside your scope, suggest contacting the team at the Contact page

{knowledge_context}"""


def get_knowledge_context(user_message: str) -> str:
    """Search knowledge base for relevant context using keyword matching."""
    entries = KnowledgeBase.objects.filter(is_active=True)
    if not entries.exists():
        return ""

    # Simple relevance scoring based on keyword overlap
    user_words = set(user_message.lower().split())
    scored = []
    for entry in entries:
        entry_words = set(entry.title.lower().split()) | set(entry.content.lower().split()[:100])
        overlap = len(user_words & entry_words)
        # Boost by priority
        score = overlap + (entry.priority * 2)
        if score > 0:
            scored.append((score, entry))

    # Sort by score, take top 5
    scored.sort(key=lambda x: x[0], reverse=True)
    top_entries = scored[:5]

    if not top_entries:
        # If no keyword match, return highest-priority entries
        top_entries = [(0, e) for e in entries[:3]]

    context_parts = []
    for _, entry in top_entries:
        context_parts.append(f"**{entry.title}** ({entry.category}):\n{entry.content}")

    if context_parts:
        return "\n**Knowledge Base Context (use this to answer accurately):**\n" + "\n\n".join(context_parts)
    return ""


def build_messages(session: ChatSession, user_message: str):
    """Build the message list for the LLM from conversation history."""
    # Get knowledge context
    knowledge_context = get_knowledge_context(user_message)

    # System message
    system_content = SYSTEM_PROMPT.format(knowledge_context=knowledge_context)

    messages = [SystemMessage(content=system_content)]

    # Add conversation history (last 20 messages for context window management)
    history = ChatMessage.objects.filter(session=session).order_by('created_at')[:20]
    for msg in history:
        if msg.role == 'user':
            messages.append(HumanMessage(content=msg.content))
        elif msg.role == 'assistant':
            messages.append(AIMessage(content=msg.content))

    # Add current user message
    messages.append(HumanMessage(content=user_message))

    return messages


def get_llm():
    """Create the ChatOpenAI instance."""
    api_key = os.getenv('OPENAI_API_KEY', '')
    if not api_key:
        raise ValueError("OPENAI_API_KEY is not set")

    return ChatOpenAI(
        model="gpt-4o-mini",
        temperature=0.7,
        max_tokens=1024,
        streaming=True,
        api_key=api_key,
    )


def stream_chat_response(session: ChatSession, user_message: str):
    """Stream the chatbot response token by token (generator)."""
    # Save user message
    ChatMessage.objects.create(
        session=session,
        role='user',
        content=user_message,
    )

    # Build messages
    messages = build_messages(session, user_message)

    # Get LLM
    llm = get_llm()

    # Stream response
    full_response = ""
    try:
        for chunk in llm.stream(messages):
            token = chunk.content
            if token:
                full_response += token
                yield token
    except Exception as e:
        logger.error(f"LLM streaming error: {e}")
        error_msg = "I'm sorry, I'm having a little trouble right now. Could you try again in a moment?"
        full_response = error_msg
        yield error_msg

    # Save assistant message
    ChatMessage.objects.create(
        session=session,
        role='assistant',
        content=full_response,
    )

    # Update session message count
    session.message_count = ChatMessage.objects.filter(session=session).count()
    session.save(update_fields=['message_count', 'updated_at'])


def get_chat_response(session: ChatSession, user_message: str) -> str:
    """Get a non-streaming response (for fallback)."""
    ChatMessage.objects.create(
        session=session,
        role='user',
        content=user_message,
    )

    messages = build_messages(session, user_message)
    llm = get_llm()

    try:
        response = llm.invoke(messages)
        content = response.content
    except Exception as e:
        logger.error(f"LLM error: {e}")
        content = "I'm sorry, I'm having a little trouble right now. Could you try again in a moment?"

    ChatMessage.objects.create(
        session=session,
        role='assistant',
        content=content,
    )

    session.message_count = ChatMessage.objects.filter(session=session).count()
    session.save(update_fields=['message_count', 'updated_at'])

    return content
