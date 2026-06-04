const About = () => {
  return (
    <div className="min-h-[calc(100vh-80px)] bg-slate-50 flex items-center justify-center p-6">
      <div className="bg-white shadow-lg rounded-3xl p-12 max-w-2xl text-center border border-gray-100">
        <h1 className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-cyan-500 mb-6">About Us</h1>
        <p className="text-xl text-gray-600 leading-relaxed">
          Welcome to our modern storefront. We're dedicated to providing you with the best products and a beautiful, seamless shopping experience.
        </p>
      </div>
    </div>
  );
};

export default About;
