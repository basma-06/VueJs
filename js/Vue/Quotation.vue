<template>
    <div class="fixed inset-0 z-30" x-data="{ open: false }" x-init="
                $watch('open', value => {
                  if (value === true) { document.body.classList.add('overflow-hidden') }
                  else { document.body.classList.remove('overflow-hidden') }
                });" x-on:close-quotation.window="open = false"
         x-on:keydown.window.escape="open = false"
         x-on:open-quotation.window="open = true"
         x-show="open">
        <div class="absolute inset-0">
            <div aria-hidden="true" class="absolute inset-0 bg-gray-500 bg-opacity-75 transition-opacity"
                 x-on:click="$dispatch('close-quotation')" x-transition:enter="ease-in-out duration-500"
                 x-transition:enter-end="opacity-100" x-transition:enter-start="opacity-0"
                 x-transition:leave="ease-in-out duration-100" x-transition:leave-end="opacity-0"
                 x-transition:leave-start="opacity-100"></div>
            <section aria-labelledby="slide-over-heading" class="absolute inset-y-0 right-0 max-w-full flex overflow-y-scroll overflow-x-hidden">
                <div class="w-screen max-w-md"
                     x-description="Slide-over panel, show/hide based on slide-over state." x-show="open"
                     x-transition:enter="transform transition ease-in-out duration-500 sm:duration-700"
                     x-transition:enter-end="translate-x-0" x-transition:enter-start="translate-x-full"
                     x-transition:leave="transform transition ease-in-out duration-500 sm:duration-700"
                     x-transition:leave-end="translate-x-full" x-transition:leave-start="translate-x-0">
                    <div class="h-full flex flex-col py-6 bg-white shadow-xl overflow-auto content-start px-8 relative">
                        <div v-if="!isLoading" class="relative w-full text-dark-blue">
                            <div class="mt-1 h-7 absolute right-3 top-2">
                                <button class="bg-white rounded-md text-black-400 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                                        x-on:click="open = false" onclick="document.getElementById('top').classList.toggle('hidden')">
                                    <span class="sr-only">Close panel</span>
                                    <svg aria-hidden="true" class="h-6 w-6" fill="none"
                                         stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M6 18L18 6M6 6l12 12" stroke-linecap="round" stroke-linejoin="round"
                                              stroke-width="2"></path>
                                    </svg>
                                </button>
                            </div>
                            <div class="mt-9 mb-3 text-4xl text-dark-blue">
                                {{$t('Quote_request')}}
                            </div>
                            <div class="space-y-6 mt-4 text-dark-blue">
                                <div v-if="isError" class="p-3 bg-red-200 border border-red-400 text-red-700 font-semibold">
                                    {{ $t(messageError) }}
                                </div>
                                <div class="grid grid-cols-2 gap-x-4">
                                    <div>
                                        <label class="font-semibold">{{$t('Departure')}}</label>
                                        <select class="border w-full p-2" v-model="form.cruiseCode">
                                            <option value="" disabled selected>{{$t('When')}}</option>
                                            <option v-for="(departure, code) in departures" :value="code">
                                                {{ moment(departure).format('DD/MM/Y') }}
                                            </option>
                                        </select>
                                    </div>
                                    <div>
                                        <label class="font-semibold">{{$t('Your_cabin')}}</label>
                                        <select class="border w-full p-2" v-model="form.cabin">
                                            <option value="" disabled selected>{{$t('The_cabin')}}</option>
                                            <option v-if="company === 'MSCYC'" v-for="(cabinCategory, code) in availablecategories" :value="code">
                                                {{ $t(cabinCategory) }}
                                            </option>
                                            <option v-else v-for="(cabinCategory, code) in availablecategories" :value="code">
                                                {{ $t(cabinCategory) }}
                                            </option>
                                        </select>
                                     </div>
                                </div>
                                <div class="grid grid-cols-2 gap-x-4">
                                    <div>
                                        <label class="font-semibold">{{$t('Number_of_adults')}}</label>
                                        <select class="border p-2 w-full" v-model="form.adults">
                                            <option value="" disabled selected>{{$t('Number_of_adults')}}</option>
                                            <option v-for="nb in [1,2,3,4,5,6]">
                                                {{ nb }}
                                            </option>
                                        </select>
                                    </div>
                                    <div class="relative">
                                        <label class="font-semibold">{{$t('Number_of_children')}}</label>
                                        <select class="border p-2 w-full absolute bottom-0 left-0" v-model="form.children">
                                            <option value="" disabled selected>{{$t('Number_of_children')}}</option>
                                            <option v-for="nb in [0,1,2,3,4,5,6]">
                                                {{ nb }}
                                            </option>
                                        </select>
                                    </div>
                                </div>
                                <div>
                                    <label class="font-semibold">{{$t('First_name')}}</label>
                                    <input type="text" v-model="form.firstName" class="border w-full p-2" :placeholder="$t('textFirstname')"/>
                                </div>
                                <div>
                                    <label class="font-semibold">{{$t('Last_name')}}</label>
                                    <input type="text" v-model="form.lastName" class="border w-full p-2" :placeholder="$t('textLastName')"/>
                                </div>
                                <div>
                                    <label class="font-semibold">{{$t('E-mail_address')}}</label>
                                    <input type="email" v-model="form.email" class="border w-full p-2" :placeholder="$t('textEmail')"/>
                                </div>
                                <div>
                                    <label class="font-semibold">{{$t('Phone_number')}}</label>
                                    <vue-tel-input v-model="form.phone" :inputOptions="{placeholder: $t('Enter_your_phone_number')}" :preferredCountries="topCountries.FR"></vue-tel-input>
                                </div>
                                <div>
                                    <textarea rows="3" v-model="form.clientComment" class="border w-full p-2" :placeholder="$t('textMessage')"></textarea>
                                </div>
                                <div class="flex gap-x-2">
                                    <input type="checkbox" v-model="form.wantToReceiveNewsletter"/>
                                    <label>{{$t('I_subscribe_to_the_newsletter')}}</label>
                                </div>
                                <button class="bg-sc-green text-center font-semibold text-white p-2 w-full" v-on:click="send">
                                    {{$t('Get_the_quote')}}
                                </button>
                            </div>
                        </div>
                        <div v-else class="my-auto">
                            <div class="m-auto">
                                <div class="font-semibold text-center mt-2 space-y-2">
                                    <h3 class="text-2xl text-sc-orange">{{$t('Your_vacation_is_approaching')}}</h3>
                                    <img v-if="user && user.name === 'Joris'" class="animate-spin-slow mx-auto w-44" src="https://freepngimg.com/thumb/rat/8-2-rat.png"/>
                                    <img v-else class="animate-spin-slow w-44 mx-auto" src="https://images.vexels.com/media/users/3/242377/isolated/preview/304e716493f158f27841095b49db1ec6-ship-wheel-nautical-element.png"/>
                                    <p>{{$t('We_calculate_the')}} <span class="text-sc-orange">{{$t('Best_price')}}</span> {{$t('For_your_cruise')}}</p>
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
import { VueTelInput } from 'vue-tel-input';
import moment from "moment/moment";
import {i18nVue} from "laravel-vue-i18n";
export default {
    components: {
        VueTelInput,
    },
    props: {
        departures: Array,
        ship: String,
        company: String,
        user: Object,
        market: String,
        duration: Number,
        availablecategories: Array
    },
    data() {
        return {
            isOpen: true,
            isError: false,
            messageError: "",
            form: {
                cruiseCode: "",
                cabin: "",
                adults: 2,
                children: 0,
                clientComment: "",
                firstName: "",
                lastName: "",
                phone: "",
                email: "",
            },
            cabinCategories: {
                I: this.$t('Interior'),
                E: this.$t('Sea'),
                B: this.$t('Balcony'),
                S: this.$t('Suite')
            },
            cabinCategoriesYC: {
                YIN: this.$t('YIN'),
                YC1: this.$t('YC1'),
                YC2: this.$t('YC2'),
                YC3: this.$t('YC3'),
                YCP: this.$t('YCP')
            },
            topCountries: {
                FR: [
                    'fr',
                    'be',
                    'mc',
                    'ch',
                    'lx',
                    'ma',
                    'dz',
                    'tn',
                    'mq',
                    're',
                    'gp',
                    'pf',
                    'yt',
                    'gf',
                    'nc'
                ]
            },
            isLoading: false,
        }
    },
    created() {
        window.addEventListener('updateCruise', this.updateSelectedCruise);
    },
    methods: {
        moment(date, format = null) {
            moment.updateLocale('fr', {
                months: 'janvier_février_mars_avril_mai_juin_juillet_août_septembre_octobre_novembre_décembre'.split('_'),
                monthsShort: 'janv_févr_mars_avr_mai_juin_juil_août_sept_oct_nov_déc'.split('_'),
                monthsParseExact: true,
                weekdays: 'dimanche_lundi_mardi_mercredi_jeudi_vendredi_samedi'.split('_'),
                weekdaysShort: 'dim._lun._mar._mer._jeu._ven._sam.'.split('_'),
                weekdaysMin: 'Di_Lu_Ma_Me_Je_Ve_Sa'.split('_'),
                weekdaysParseExact: true,
                longDateFormat: {
                    LT: 'HH:mm',
                    LTS: 'HH:mm:ss',
                    L: 'DD/MM/YYYY',
                    LL: 'D MMMM YYYY',
                    LLL: 'D MMMM YYYY HH:mm',
                    LLLL: 'dddd D MMMM YYYY HH:mm'
                },
                calendar: {
                    sameDay: '[Aujourd’hui à] LT',
                    nextDay: '[Demain à] LT',
                    nextWeek: 'dddd [à] LT',
                    lastDay: '[Hier à] LT',
                    lastWeek: 'dddd [dernier à] LT',
                    sameElse: 'L'
                },
                relativeTime: {
                    future: 'dans %s',
                    past: 'il y a %s',
                    s: 'quelques secondes',
                    m: 'une minute',
                    mm: '%d minutes',
                    h: 'une heure',
                    hh: '%d heures',
                    d: 'un jour',
                    dd: '%d jours',
                    M: 'un mois',
                    MM: '%d mois',
                    y: 'un an',
                    yy: '%d ans'
                },
                dayOfMonthOrdinalParse: /\d{1,2}(er|e)/,
                ordinal: function (number) {
                    return number + (number === 1 ? 'er' : 'e');
                },
                meridiemParse: /PD|MD/,
                isPM: function (input) {
                    return input.charAt(0) === 'M';
                },
                // In case the meridiem units are not separated around 12, then implement
                // this function (look at locale/id.js for an example).
                // meridiemHour : function (hour, meridiem) {
                //     return /* 0-23 hour, given meridiem token and hour 1-12 */ ;
                // },
                meridiem: function (hours, minutes, isLower) {
                    return hours < 12 ? 'PD' : 'MD';
                },
                week: {
                    dow: 1, // Monday is the first day of the week.
                    doy: 4  // Used to determine first week of the year.
                }
            });
            return moment(date, format)
        },
        updateSelectedCruise(event) {
            this.form.cruiseCode = event.detail.cruise_code;
            this.form.cabin = event.detail.category;
        },
        send() {
            this.isLoading = true;
            this.isError = true;
            this.validatePayload();
            if (this.isError) {
              this.isLoading = false;
            } else {
              axios.post("/api/quotation", {
                company_code: this.company,
                cabin_category_code: this.form.cabin,
                adult: this.form.adults,
                child: this.form.children,
                first_name: this.form.firstName,
                last_name: this.form.lastName,
                mail: this.form.email,
                phone: this.form.phone,
                ship_code: this.ship,
                cruise_code: this.form.cruiseCode,
                client_message: this.form.clientComment,
                departure: moment(this.departures[this.form.cruiseCode] ?? '').format('Y-MM-DD') ?? null,
                market: this.market === "AL" ? "ES" : this.market,
                currency: this.market === "AL" ? "USD" : "EUR",
                duration: this.duration,
              }).then(response => {
                if (response.status === 200) {
                  window.location.href = response.data.redirect;
                }
              }).catch(error => {
                this.isError = true;
                this.messageError = error.response.data.message;
                this.isLoading = false;
              });
            }
        },
        validatePayload() {
            if (this.form.cruiseCode.length === 0) {
                this.messageError = this.$t('selectCruise');
                return;
            }
            if (this.form.cabin.length === 0) {
                this.messageError = this.$t('selectCabin');
                return;
            }
            if (this.form.firstName.length === 0) {
                this.messageError = this.$t('firstNameRequired');
                return;
            }
            if (this.form.lastName.length === 0) {
                this.messageError = this.$t('lastNameRequired');
                return;
            }
            if (!this.validateEmail(this.form.email)) {
                this.messageError = this.$t('emailInvalid');
                return;
            }
            if (this.form.phone.length === 0) {
                this.messageError = this.$t('phoneRequired');
                return;
            }
            if (this.form.adults <= 0) {
                this.messageError = this.$t('adultsRequired');
                return;
            }
            if (this.form.children < 0) {
                this.messageError = this.$t('childrenError');
                return;
            }
            this.isError = false;
        },
        validateEmail(email) {
            let regex = /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/;
            return regex.test(email);
        }
    },
}
</script>
<style scoped>

</style>
