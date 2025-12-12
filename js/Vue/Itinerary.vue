<template>
    <button class="font-medium text-base leading-7 transition duration-0 hover:duration-300 text-white hover:bg-indigo-50 border-4 border-sc-orange bg-sc-orange px-5 py-2 lg:w-1/2 w-full hover:bg-white hover:text-black"
            x-on:click="$dispatch('open')" v-on:click="setItinerarySlideOver()"
            type="button"
    >
        {{$t('See_the_route')}}
    </button>
    <Steps ref="steps"/>
</template>

<script>
import Steps from "./Steps.vue";

export default {
    components: {Steps},
    props: {
        cruises: Array,
        destinations: Array,
        ports: Array,
        companies: Array,
        ships: Array,
        duration: Array,
        date: Array,
        visible: Boolean,
        itinerary: Object
    },
    data() {
        return {
            page: 1
        }
    },
    mounted() {

    },
    updated() {

    },
    methods: {
        updateItinerary(event) {
            this.itinerary = event.detail.itinerary;
            this.setItinerarySlideOver();
        },
        setItinerarySlideOver() {
            var obj = JSON.parse(this.itinerary);
            let itinerary = obj;
            let map = obj.map;
            let steps = obj.steps;
            this.$refs.steps.update(map, steps);
        },
    }
}
</script>

<style scoped>
</style>
