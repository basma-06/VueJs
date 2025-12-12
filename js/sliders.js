import Glide from "@glidejs/glide";
export default class Sliders {
    setupDiscoverSlider() {
        this.setupDiscoverSliders();
    }
    setupDiscoverSliders() {
        let countDiscoverSliders = document.querySelectorAll('.tab').length;
        this.discoverSliders = [];
        for (let i = 0; i < countDiscoverSliders; i++) {
            if (document.getElementsByClassName(`carousel--discover-${i}`).length === 1) {
                this.discoverSliders[`.carousel--discover-${i}`] = new Glide(`.carousel--discover-${i}`, {
                    type: 'slider',
                    bound: true,
                    rewind: true,
                    perView: 4,
                    startAt: 0,
                    breakpoints: {
                        767: {
                            perView: 1,
                            peek: {
                                before: 0,
                                after: 50
                            }
                        },
                        1023: {perView: 2}
                    },
                    swipeThreshold: 40
                }).mount();
            }
        }
    }
    refreshSlider(selector) {
        this.discoverSliders[selector].update();
    }
}
