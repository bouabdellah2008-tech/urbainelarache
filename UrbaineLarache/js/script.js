document.addEventListener('DOMContentLoaded', function() {
    const cityButtons = document.querySelectorAll('.city-btn');
    let currentCity = 'larache';
    
    cityButtons.forEach(button => {
        button.addEventListener('click', function() {
            cityButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            currentCity = this.dataset.city;
            applyCityTheme(currentCity);
        });
    });
    
    applyCityTheme('larache');
});

function applyCityTheme(city) {
    const hero = document.querySelector('.hero');
    const sectionTitle = document.querySelectorAll('.section-title');
    const cityCards = document.querySelectorAll('.city-card');
    const newsItems = document.querySelectorAll('.news-item h4');
    const footerLinks = document.querySelectorAll('.footer-section a');
    
    if (city === 'larache') {
        hero.style.background = 'linear-gradient(135deg, #00bcd4, #00838f)';
        cityCards[0].style.background = 'linear-gradient(135deg, #00bcd4, #006064)';
        cityCards[1].style.opacity = '0.8';
        sectionTitle.forEach(title => title.style.color = '#2c3e50');
        newsItems[0].style.color = '#006064';
        footerLinks.forEach(link => link.addEventListener('mouseover', function() {
            this.style.color = '#00bcd4';
        }));
    } else if (city === 'ouazzane') {
        hero.style.background = 'linear-gradient(135deg, #8fbc8f, #556b2f)';
        cityCards[1].style.background = 'linear-gradient(135deg, #8fbc8f, #556b2f)';
        cityCards[0].style.opacity = '0.8';
        sectionTitle.forEach(title => title.style.color = '#556b2f');
        newsItems[0].style.color = '#556b2f';
        footerLinks.forEach(link => link.addEventListener('mouseover', function() {
            this.style.color = '#8fbc8f';
        }));
    }
}