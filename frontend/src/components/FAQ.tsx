import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQ = () => {
  const faqs = [
    {
      question: "How do I get started with TaskFlow?",
      answer: "Getting started is simple! Sign up for a free account, create your first project, and invite your team members. You can start organizing tasks and tracking progress immediately."
    },
    {
      question: "Can I customize the workflow for my team?",
      answer: "Absolutely! TaskFlow is highly customizable. You can create custom task columns, tags, and workflows that match your team's specific needs and processes."
    },
    {
      question: "Is my data secure?",
      answer: "Yes, security is our top priority. We use industry-standard encryption, secure authentication, and implement row-level security policies to ensure your data is protected at all times."
    },
    {
      question: "How many team members can I add?",
      answer: "The number of team members depends on your plan. The Free plan allows up to 5 members, while Pro and Enterprise plans support unlimited team members."
    },
    {
      question: "Can I integrate TaskFlow with other tools?",
      answer: "Yes! TaskFlow integrates with popular tools and services. Our API also allows you to build custom integrations tailored to your workflow."
    },
    {
      question: "What happens to my data if I cancel my subscription?",
      answer: "If you cancel your subscription, you can export all your data before the cancellation takes effect. Your data will be available for 30 days after cancellation for download."
    },
    {
      question: "Do you offer a mobile app?",
      answer: "TaskFlow is fully responsive and works great on mobile browsers. We're also working on native iOS and Android apps that will be released soon."
    },
    {
      question: "How does the free trial work?",
      answer: "Our free plan is available indefinitely with basic features. You can also try our Pro plan free for 14 days with no credit card required."
    }
  ];

  return (
    <section id="faq" className="py-20 px-4 bg-muted/30">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-muted-foreground">
            Everything you need to know about TaskFlow
          </p>
        </div>

        <Accordion type="single" collapsible className="w-full space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="bg-background border border-border rounded-xl px-6 shadow-sm"
            >
              <AccordionTrigger className="text-left text-lg font-semibold hover:no-underline">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground pt-2">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};

export default FAQ;
