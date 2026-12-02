const HeroSection = () => {
    return (
        <main className="hero">
            <div className="hero-content">
                <h1>YOUR FEET DESERVE THE BEST</h1>

                <p>Experience the comfort and style of our premium footwear.</p>

                <div className="hero-btn">
                    <button>Shop now</button>
                    <button>Category</button>
                </div>

                <div className="shopping">
                    <p>Also available on</p>

                    <div className="brand-icons">
                        <img src="/images/flipkart_logo.png" alt="flipkart" />
                        <img src="/images/amazon_logo.png" alt="amazon" />
                    </div>
                </div>
            </div>


            <div className="hero-image">
                <img src="/images/Shoe_photo.png" alt="shoes" />
            </div>
        </main>
    );
};

export default HeroSection;


