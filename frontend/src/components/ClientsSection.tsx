const ClientsSection = () => {
  const clients = [
    { name: "Brand 1", color: "bg-gradient-to-br from-blue-500 to-purple-500" },
    { name: "Brand 2", color: "bg-gradient-to-br from-purple-500 to-pink-500" },
    { name: "Brand 3", color: "bg-gradient-to-br from-pink-500 to-red-500" },
    { name: "Brand 4", color: "bg-gradient-to-br from-red-500 to-orange-500" },
    { name: "Brand 5", color: "bg-gradient-to-br from-orange-500 to-yellow-500" },
    { name: "Brand 6", color: "bg-gradient-to-br from-yellow-500 to-green-500" },
    { name: "Brand 7", color: "bg-gradient-to-br from-green-500 to-teal-500" },
    { name: "Brand 8", color: "bg-gradient-to-br from-teal-500 to-cyan-500" }
  ];

  return (
    <section className="py-20 px-4 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-sm text-primary font-semibold mb-3">Top Clients</p>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
            We've built solutions for...
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Design anything from simple icons to fully featured websites and applications.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {clients.map((client, index) => (
            <div
              key={index}
              className="bg-background rounded-2xl p-8 border border-border shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 flex items-center justify-center min-h-[120px]"
            >
              <div className={`w-24 h-24 rounded-lg ${client.color} opacity-20`}></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ClientsSection;
