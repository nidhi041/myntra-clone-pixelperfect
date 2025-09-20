
const HeroSection = () => {
  return (
    <section className="relative w-full">
      {/* Promotional Images */}
      <div className="w-full">
        <img 
          src="/assets/discount.png" 
          alt="Discount Offer" 
          className="w-full h-auto object-cover"
        />
        <img 
          src="/assets/hdfc.png" 
          alt="HDFC Bank Offer" 
          className="w-full h-auto object-cover"
        />
      </div>
    </section>
  );
};

export default HeroSection;