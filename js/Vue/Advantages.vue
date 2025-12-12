<template>
    <div class="fixed inset-0 z-30" x-data="{ open: false }" x-init="
                $watch('open', value => {
                  if (value === true) { document.body.classList.add('overflow-hidden') }
                  else { document.body.classList.remove('overflow-hidden') }
                });" x-on:close-advantages.window="open = false"
         x-on:keydown.window.escape="open = false"
         x-on:open-advantages.window="open = true"
         x-show="open">
        <div class="absolute inset-0">
            <div aria-hidden="true" class="absolute inset-0 bg-gray-500 bg-opacity-75 transition-opacity"
                 x-on:click="$dispatch('close-advantages')" x-transition:enter="ease-in-out duration-500"
                 x-transition:enter-end="opacity-100" x-transition:enter-start="opacity-0"
                 x-transition:leave="ease-in-out duration-100" x-transition:leave-end="opacity-0"
                 x-transition:leave-start="opacity-100"></div>
            <section aria-labelledby="slide-over-heading" class="absolute inset-y-0 right-0 max-w-full flex overflow-y-scroll">
                <div class="w-screen max-w-md"
                     x-description="Slide-over panel, show/hide based on slide-over state." x-show="open"
                     x-transition:enter="transform transition ease-in-out duration-500 sm:duration-700"
                     x-transition:enter-end="translate-x-0" x-transition:enter-start="translate-x-full"
                     x-transition:leave="transform transition ease-in-out duration-500 sm:duration-700"
                     x-transition:leave-end="translate-x-full" x-transition:leave-start="translate-x-0">
                    <div class="h-auto flex flex-col py-6 bg-white shadow-xl overflow-auto content-start px-8 relative">
                        <div class="relative w-full">
                            <div class="ml-3 h-7 absolute right-6 top-6">
                                <button class="bg-white rounded-md text-black-400 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                                        x-on:click="open = false">
                                    <span class="sr-only">Close panel</span>
                                    <svg aria-hidden="true" class="h-6 w-6" fill="none"
                                         stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M6 18L18 6M6 6l12 12" stroke-linecap="round" stroke-linejoin="round"
                                              stroke-width="2"></path>
                                    </svg>
                                </button>
                            </div>
                            <div class="mt-12 mb-3 text-4xl">
                                {{$t('Benefits_of_cruising')}}
                            </div>
                            <div class="space-y-8 mt-4 text-dark-blue">
                                <div v-for="advantage in advantages" class="space-y-2">
                                    <div class="flex space-x-2 mt-8 font-light text-xl">
                                        <span class="material-icons">
                                            {{ advantage.icon }}
                                        </span>
                                        <p>
                                            {{ advantage['title_'+langmin] ?? advantage.title_fr }}
                                        </p>
                                    </div>
                                    <div v-html="advantage['description_'+langmin] ?? advantage.description_fr"></div>
                                    <img class="h-auto" :src="'https://www.starcroisieres.com/img/admin/advantages/' + advantage.img" onerror="if (this.src != '/img/default/image-non-disponible.webp') this.src='/img/default/image-non-disponible.webp'; this.alt='Image non disponible'">
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    </div>
</template>

<script>

export default {
    props: {
        langmin: String,
    },
    data() {
        return {
            isOpen: true,
            advantages: []
        }
    },
    created() {
        window.addEventListener('updateAdvantages', this.updateAdvantages);
    },
    methods: {
        updateAdvantages(event) {
            this.advantages = event.detail.advantages ?? [];
        },
        setAdvantages(advantages) {
            this.advantages = advantages;
        }
    }
}

</script>

<style scoped>

</style>
