<template>
    <div class="fixed inset-0 z-30" x-data="{ open: false }" x-init="
                $watch('open', value => {
                  if (value === true) { document.body.classList.add('overflow-hidden') }
                  else { document.body.classList.remove('overflow-hidden') }
                });" x-on:close.window="open = false"
         x-on:keydown.window.escape="open = false"
         x-on:open.window="open = true"
         x-show="open">
        <div class="absolute inset-0">
            <div aria-hidden="true" class="absolute inset-0 bg-gray-500 bg-opacity-75 transition-opacity"
                 x-on:click="$dispatch('close')" x-transition:enter="ease-in-out duration-500"
                 x-transition:enter-end="opacity-100" x-transition:enter-start="opacity-0"
                 x-transition:leave="ease-in-out duration-100" x-transition:leave-end="opacity-0"
                 x-transition:leave-start="opacity-100"></div>
            <section aria-labelledby="slide-over-heading" class="absolute inset-y-0 right-0 max-w-full flex overflow-y-scroll" id="steps">
                <div class="w-screen max-w-md"
                     x-description="Slide-over panel, show/hide based on slide-over state." x-show="open"
                     x-transition:enter="transform transition ease-in-out duration-500 sm:duration-700"
                     x-transition:enter-end="translate-x-0" x-transition:enter-start="translate-x-full"
                     x-transition:leave="transform transition ease-in-out duration-500 sm:duration-700"
                     x-transition:leave-end="translate-x-full" x-transition:leave-start="translate-x-0">
                    <div class="h-auto flex flex-col py-6 bg-white shadow-xl overflow-auto content-start px-8 relative">
                        <div class="relative w-full">
                            <div class="ml-3 h-7 absolute right-0 top-4">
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
                            <div class="mt-4 mb-3 pt-6 text-4xl">
                                {{$t('Cruise_itinerary')}}
                            </div>
                            <div>
                                <img class="h-auto" :src="'https://www.starcroisieres.com/img/igmap/FR/' + map + '_map_900_600.png'" onerror="if (this.src != '/img/default/image-non-disponible.webp') this.src='/img/default/image-non-disponible.webp';" />
                            </div>
                            <div class="space-y-4 mt-4 text-dark-blue">
                                <div v-for="(port, index) in adjustedPorts" :key="index" class="space-y-2">
                                    <div v-if="!port.isSeaDay">
                                        <p class="text-xl">
                                            {{$t('Day')}} {{ port.displayIndex }} -
                                            {{ port.port ? port.port[this.lang === 'FR' ? 'name' : 'name_' + this.lang.toLowerCase()] : $t('At_sea') }},
                                            {{ this.lang === 'fr' ? (port.port ? port.port.country?.name_fr : '') : (port.port ? port.port.country?.name: '')  }}
                                        </p>
                                        <div class="space-x-1">
                                            <p v-if="port.arrival && moment(port.arrival).isValid() && index != 0" class="font-semibold inline">
                                                {{ !port.departure ? $t('ArrivalTime') : $t('Arrival') }} {{ moment(port.arrival).format('H:mm') }}
                                            </p>
                                            <p v-if="port.departure && moment(port.departure).isValid() && index != Object.keys(adjustedPorts).length - 1" class="font-semibold inline">
                                                {{ port.displayIndex === 1 ? $t('DepartureTime') : $t('Departure') }} {{ moment(port.departure).format('H:mm') }}
                                            </p>
                                        </div>
                                        <img class="h-auto" :src="port.port ? 'https://www.starcroisieres.com/img/admin/ports/' + port.port.image?.img_name : ''" onerror="if (this.src != '/img/default/image-non-disponible.webp') this.src='/img/default/image-non-disponible.webp';" />
                                        <div class="text-sm" v-html="port.port && port.port[this.lang === 'FR' ? 'description' : 'description_' + this.lang.toLowerCase()]">
                                        </div>
                                    </div>
                                    <div v-else>
                                        <p class="text-xl">
                                            {{$t('Day')}} {{ port.displayIndex }} - {{$t('At_sea')}}
                                        </p>
                                        <img class="h-auto" :src="'/img/default/image-non-disponible.webp'" onerror="if (this.src != '/img/default/image-non-disponible.webp') this.src='/img/default/image-non-disponible.webp';" />
                                    </div>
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

import moment from "moment/moment";

export default {
    props: {
      lang: String
    },
    data() {
        return {
            isOpen: true,
            ports: [],
            map: ""
        }
    },
    created() {
        window.addEventListener('updateItinerary', this.updateItinerary);
    },
    computed: {
        adjustedPorts() {
            let adjustedPorts = [];
            let currentDay = 1;

            for (let i = 0; i < this.ports.length; i++) {
                let currentPort = this.ports[i];
                adjustedPorts.push({
                    ...currentPort,
                    displayIndex: currentDay,
                    isSeaDay: false
                });

                if (i < this.ports.length - 1) {
                    let nextPort = this.ports[i + 1];
                    let arrival = moment(nextPort.arrival).format('Y-MM-DD');
                    let departure = moment(currentPort.departure).format('Y-MM-DD');
                    let daysDifference = moment(arrival).diff(moment(departure), 'days');
                    let currentArrival = moment(currentPort.arrival).format('Y-MM-DD');
                    let daysDifferenceSameStep = moment(departure).diff(moment(currentArrival), 'days');

                    if (daysDifference >= 1) {
                        daysDifference = daysDifference - 1;
                    }

                    if (daysDifferenceSameStep >= 1) {
                        daysDifferenceSameStep = daysDifferenceSameStep - 1;
                    }

                    //Ajoute les jours en mer si une différence de date dans la même step
                    if (!moment(currentPort.arrival).isSame(moment(currentPort.departure), 'day') && daysDifferenceSameStep >= 1) {
                        currentDay++
                        for (let j = 0; j < daysDifferenceSameStep; j++) {
                            let days = j+1;
                            let seaDay = {
                                name: this.$t('at_sea'),
                                country: '',
                                departure: moment(currentPort.departure).add(days, 'days').toDate(),
                                description: this.$t('at_sea_description'),
                                image: null,
                                displayIndex: currentDay,
                                isSeaDay: true
                            };
                            adjustedPorts.push(seaDay);
                        }
                    }

                    if (!moment(nextPort.arrival).isSame(moment(currentPort.departure), 'day') && daysDifference >=1) {
                        // Ajouter une étape pour chaque jour en mer
                        for (let j = 0; j < daysDifference; j++) {
                            let days = j+1;
                            currentDay++
                            let seaDay = {
                                name: this.$t('at_sea'),
                                country: '',
                                departure: moment(currentPort.departure).add(days, 'days').toDate(),
                                description: this.$t('at_sea_description'),
                                image: null,
                                displayIndex: currentDay,
                                isSeaDay: true
                            };
                            adjustedPorts.push(seaDay);
                        }
                    }
                }
                currentDay++
            }

            return adjustedPorts;
        }
    },
    methods: {
        moment(date, format = null) {
            moment.updateLocale('fr', {
                months : 'janvier_février_mars_avril_mai_juin_juillet_août_septembre_octobre_novembre_décembre'.split('_'),
                monthsShort : 'janv_févr_mars_avr_mai_juin_juil_août_sept_oct_nov_déc'.split('_'),
                monthsParseExact : true,
                weekdays : 'dimanche_lundi_mardi_mercredi_jeudi_vendredi_samedi'.split('_'),
                weekdaysShort : 'dim._lun._mar._mer._jeu._ven._sam.'.split('_'),
                weekdaysMin : 'Di_Lu_Ma_Me_Je_Ve_Sa'.split('_'),
                weekdaysParseExact : true,
                longDateFormat : {
                    LT : 'HH:mm',
                    LTS : 'HH:mm:ss',
                    L : 'DD/MM/YYYY',
                    LL : 'D MMMM YYYY',
                    LLL : 'D MMMM YYYY HH:mm',
                    LLLL : 'dddd D MMMM YYYY HH:mm'
                },
                calendar : {
                    sameDay : '[Aujourd’hui à] LT',
                    nextDay : '[Demain à] LT',
                    nextWeek : 'dddd [à] LT',
                    lastDay : '[Hier à] LT',
                    lastWeek : 'dddd [dernier à] LT',
                    sameElse : 'L'
                },
                relativeTime : {
                    future : 'dans %s',
                    past : 'il y a %s',
                    s : 'quelques secondes',
                    m : 'une minute',
                    mm : '%d minutes',
                    h : 'une heure',
                    hh : '%d heures',
                    d : 'un jour',
                    dd : '%d jours',
                    M : 'un mois',
                    MM : '%d mois',
                    y : 'un an',
                    yy : '%d ans'
                },
                dayOfMonthOrdinalParse : /\d{1,2}(er|e)/,
                ordinal : function (number) {
                    return number + (number === 1 ? 'er' : 'e');
                },
                meridiemParse : /PD|MD/,
                isPM : function (input) {
                    return input.charAt(0) === 'M';
                },
                // In case the meridiem units are not separated around 12, then implement
                // this function (look at locale/id.js for an example).
                // meridiemHour : function (hour, meridiem) {
                //     return /* 0-23 hour, given meridiem token and hour 1-12 */ ;
                // },
                meridiem : function (hours, minutes, isLower) {
                    return hours < 12 ? 'PD' : 'MD';
                },
                week : {
                    dow : 1, // Monday is the first day of the week.
                    doy : 4  // Used to determine first week of the year.
                }
            });
            return moment(date, format)
        },
        updateItinerary(event) {
            this.update(event.detail.itinerary.map, event.detail.itinerary.steps)
        },
        update(map, steps) {
            this.setMap(map);
            this.setPorts(steps);
            setTimeout(function () {
                document.querySelector('#steps').scrollTop = 0;
            }, 10);
        },
        setMap(map) {
            this.map = map;
        },
        setPorts(ports) {
            this.ports = ports;
        }
    }
}

</script>

<style scoped>

</style>
