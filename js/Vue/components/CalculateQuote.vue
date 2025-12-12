<template>
    <div class="w-full max-w-md">
        <form class="bg-white rounded px-2 pt-1 pb-8 mb-2">
            <h3 class="mb-3 text-primary text-3xl font-semibold">{{ $t('quoteRequest') }}</h3>
            <div class="flex flex-wrap -mx-3 mb-2">
                <div class="w-full md:w-1/2 px-3 mb-3 md:mb-0">
                    <div class="relative">
                        <select name="date" v-model="form.departure" class="block appearance-none w-full bg-gray-200 border border-gray-200 text-gray-700 py-3 px-4 pr-8 rounded leading-tight focus:outline-none focus:bg-white focus:border-gray-500" id="sc-calculateQuoteDeparture">
                            <option value="">{{ $t('when') }}</option>
                            <option v-for="departure in departures" :key="departure" :value="departure">
                                {{departure}}
                            </option>
                        </select>
                        <div class="input-errors" v-for="(error, index) of v$.form.departure.$errors" :key="index">
                            <div class="error-msg text-red-500 text-xs italic">{{ error.$message }}</div>
                        </div>
                    </div>
                </div>
                <div class="w-full md:w-1/2 px-3 mb-3 md:mb-0">
                    <div class="relative">
                        <select name="cabin_category_code" v-model="form.cabin_category_code" class="block appearance-none w-full bg-gray-200 border border-gray-200 text-gray-700 py-3 px-4 pr-8 rounded leading-tight focus:outline-none focus:bg-white focus:border-gray-500" id="sc-calculateQuoteCategory">
                            <option value="">{{ $t('cabin') }}</option>
                            <option v-for="category in categories" :key="category.cabin_category_code" :value="category.cabin_category_code" >
                                {{category.category_name}}
                            </option>
                        </select>
                        <div class="input-errors" v-for="(error, index) of v$.form.cabin_category_code.$errors" :key="index">
                            <div class="error-msg text-red-500 text-xs italic">{{ error.$message }}</div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- adult, child -->
            <div class="flex flex-wrap -mx-3 mb-2">
                <div class="w-full md:w-1/2 px-3 mb-3 md:mb-0">
                    <div class="relative">
                        <select name="adult" v-model="form.adult" class="block appearance-none w-full bg-gray-200 border border-gray-200 text-gray-700 py-3 px-4 pr-8 rounded leading-tight focus:outline-none focus:bg-white focus:border-gray-500" id="grid-state">
                            <option value="">{{ $t('adult') }}</option>
                            <option v-for="n in 15" :key="n" :value="n" > {{n}} </option>
                        </select>
                        <div class="input-errors" v-for="(error, index) of v$.form.adult.$errors" :key="index">
                            <div class="error-msg text-red-500 text-xs italic">{{ error.$message }}</div>
                        </div>
                    </div>
                </div>
                <div class="w-full md:w-1/2 px-3 mb-3 md:mb-0">
                    <div class="relative">
                        <select name="child" v-model="form.child" class="block appearance-none w-full bg-gray-200 border border-gray-200 text-gray-700 py-3 px-4 pr-8 rounded leading-tight focus:outline-none focus:bg-white focus:border-gray-500" id="grid-state">
                            <option value="">{{ $t('child') }}</option>
                            <option v-for="n in 15" :key="n-1" :value="n-1" > {{n-1}} </option>
                        </select>
                        <div class="input-errors" v-for="(error, index) of v$.form.child.$errors" :key="index">
                            <div class="error-msg text-red-500 text-xs italic">{{ error.$message }}</div>
                        </div>
                    </div>
                </div>
            </div>
            <!-- end  adult, child -->

            <div class="mb-2">
                <label class="block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2" for="grid-city">{{ $t('firstname') }}</label>
                <div class="relative">
                    <input v-model="form.first_name" type="text" :placeholder="$t('firstname')" class="form-control" name="first_name" required>
                    <div class="input-errors" v-for="(error, index) of v$.form.first_name.$errors" :key="index">
                        <div class="error-msg text-red-500 text-xs italic">{{ error.$message }}</div>
                    </div>
                </div>
            </div>

            <div class="mb-2">
                <label class="block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2" for="grid-state">{{ $t('lastname') }}</label>
                <div class="relative">
                    <input v-model="form.last_name" type="text" :placeholder="$t('lastname')" class="form-control" name="last_name" required>
                    <div class="input-errors" v-for="(error, index) of v$.form.last_name.$errors" :key="index">
                        <div class="error-msg text-red-500 text-xs italic">{{ error.$message }}</div>
                    </div>
                </div>
            </div>

            <div class="mb-2">
                <label class="block text-gray-700 text-sm font-bold mb-2" for="username">{{ $t('email') }}</label>
                <input v-model="form.email" type="email" :placeholder="$t('email')" name="email" class="form-control appearance-none border rounded w-full py-2 px-3 text-gray-700 mb-3 leading-tight focus:outline-none focus:shadow-outline" id="email">
                <div class="input-errors" v-for="(error, index) of v$.form.email.$errors" :key="index">
                    <div class="error-msg text-red-500 text-xs italic">{{ error.$message }}</div>
                </div>
            </div>

            <div class="mb-2">
                <label class="block text-gray-700 text-sm font-bold mb-2" for="password">{{ $t('phone') }}</label>
                <vue-tel-input v-model="form.phone_number" :placeholder="$t('phone')" class="form-control appearance-none border rounded w-full py-2 px-3 text-gray-700 mb-3 leading-tight focus:outline-none focus:shadow-outline" id="phone_number" name="phone_number"></vue-tel-input>
                <div class="input-errors" v-for="(error, index) of v$.form.phone_number.$errors" :key="index">
                    <div class="error-msg text-red-500 text-xs italic">{{ error.$message }}</div>
                </div>
            </div>

            <div class="mb-2">
                <label class="block text-gray-700 text-sm font-bold mb-2" for="address">{{ $t('address') }}</label>
                <input v-model="form.address" type="text" :placeholder="$t('address')" name="address" class="form-control appearance-none border rounded w-full py-2 px-3 text-gray-700 mb-3 leading-tight focus:outline-none focus:shadow-outline" id="address">
            </div>

            <div class="mb-2">
                <label class="block text-gray-700 text-sm font-bold mb-2" for="username">{{ $t('country') }}</label>
                <select name="country" v-model="form.country" class="block appearance-none w-full bg-gray-200 border border-gray-200 text-gray-700 py-3 px-4 pr-8 rounded leading-tight focus:outline-none focus:bg-white focus:border-gray-500" id="grid-state">
                    <option value="">{{ $t('country') }}</option>
                    <option v-for="country in countries" :key="country.name" :value="country.name">
                        {{country.name}}
                    </option>
                </select>
                <div class="input-errors" v-for="(error, index) of v$.form.country.$errors" :key="index">
                    <div class="error-msg text-red-500 text-xs italic">{{ error.$message }}</div>
                </div>
            </div>

            <div class="mb-2">
                <label for="message" class="block mb-2 text-sm font-bold text-gray-700 dark:text-white">{{ $t('message') }}</label>
                <textarea  id="customer_message" name="customer_message" rows="3" cols="33" v-model="form.customer_message" class="block p-2.5 w-full text-sm text-gray-900 bg-gray-50 rounded-lg border border-gray-300 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" :placeholder="$t('textMessage')">
                </textarea>
            </div>

            <div class="mb-1">
                <input
                    class="mr-1"
                    type="checkbox"
                    v-model="form.newsletter"
                    name="newsletter"
                />
                <label class="mb-2 text-sm text-gray-700 dark:text-white" for="newsletter">
                    {{ $t('newsletter') }}
                </label>
            </div>

           <button type="button" @click="validate()" class="py-3 px-4 flex font-bold justify-center items-center bg-yellow-300 hover:bg-yellow-400 focus:ring-yellow-400 text-white w-full leading-6 text-white transition duration-150 ease-in-out rounded-md shadow text-center text-base shadow-md focus:outline-none focus:ring-2 focus:ring-offset-2 rounded-lg max-w-md">
               <div class="loader hidden">
                   <svg class="w-5 h-5 mr-3 -ml-1 text-white animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                       <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                       <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                   </svg>
               </div>
               {{ $t('getQuote') }}
            </button>

            <div id="text" class="error-msg text-red-500 text-md text-bold italic mt-3"></div>

        </form>
    </div>
</template>

<script>
import useVuelidate from '@vuelidate/core'
import { required, email, minLength } from '@vuelidate/validators'
import { trans } from 'laravel-vue-i18n';
import { loadLanguageAsync } from 'laravel-vue-i18n';

export default {
    props: ['shipCode', 'companyCode', 'cruiseCode', 'market', 'hostname', 'itineraryCode'],
    setup () {
        return { v$: useVuelidate() }
    },
    data () {
        return {
            errors: '',
            categories: {},
            departures: {},
            countries: {},
            form: new Form({
                first_name: '',
                last_name: '',
                phone_number: '',
                email: '',
                price: 0,
                cabin_category_code: '',
                departure: '',
                adult: '',
                child: '',
                country: '',
                customer_message: '',
                origin: 'site',
                cruise_code: this.cruiseCode,
                company_code: this.companyCode,
                ship_code: this.shipCode,
                market: this.market,
                cabin_code: '',
                currency: '',
                address: '',
                newsletter: false
            })
        }
    },
    validations() {
        return {
            form: {
                first_name: {
                    required, name_validation: {
                        $validator: validName,
                        $message: 'Firstname only contain letters, dashes (-) and spaces'
                    }
                },
                last_name: {
                    required, name_validation: {
                        $validator: validName,
                        $message: 'Lastname only contain letters, dashes (-) and spaces'
                    }
                },
                country: { required },
                adult:  { required },
                child:  { required },
                departure:  { required },
                phone_number: { required },
                cabin_category_code: { required },
                email: { required, email },
            },
        }
    },
    mounted() {
        let categoriesSecurity = [
            {
                cabin_category_code: "I",
                category_name: "Interieure"
            },
            {
                cabin_category_code: "E",
                category_name: "Exterieure"
            },
            {
                cabin_category_code: "B",
                category_name: "Balcon"
            },
            {
                cabin_category_code: "S",
                category_name: "Suite"
            }
        ];
        let departure = window.localStorage.getItem('departure');
        let cabinCategoryCode = window.localStorage.getItem('cabinCategoryCode');
        if (this.companyCode === 'MSCYC') {
            axios.get('/api/mscyc/categories')
                .then(( response ) => {
                    if (response.data.length > 0) {
                        this.categories = response.data;
                    } else {
                        //mandatory parameter, security
                        this.categories = categoriesSecurity;
                    }
                    if (cabinCategoryCode && this.categories.includes(cabinCategoryCode)) {
                        this.form.cabin_category_code = cabinCategoryCode;
                    }
                })
        } else {
            axios.get('/api/categories')
                .then(( response ) => {
                    if (response.data.length > 0) {
                        this.categories = response.data;
                        if (cabinCategoryCode && this.categories.includes(cabinCategoryCode)) {
                            this.form.cabin_category_code = cabinCategoryCode;
                        }
                    } else {
                        //mandatory parameter, security
                        this.categories = categoriesSecurity;
                    }
                })
        }

        axios.get('/api/countries')
            .then(( response ) => {
                this.countries = response.data;
            })
        axios.get('/api/product/'+this.itineraryCode).
            then(( response ) => {
                if (response.data.length > 0) {
                    this.departures = response.data;
                    if (departure && this.departures.includes(departure)) {
                        this.form.departure = departure;
                    }
                } else {
                    //mandatory parameter, security
                    const date = new Date();
                    let day = date.getDate();
                    let month = date.getMonth();
                    if (month < 12) {
                        month = month+1;
                    }
                    let year = date.getFullYear();
                    if (day < 10) day = '0' + day;
                    if (month < 10) month = '0' + month;
                    let currentDate = `${day}/${month}/${year}`;
                    this.departures = [
                        currentDate
                    ]
                }
            })
    },
    methods: {
        validate() {
            this.v$.$validate();
            if (this.v$.$errors.length === 0) {
                this.getPrice();
            } else {
                console.error('Error : ' + JSON.stringify(this.v$.$errors));
            }
        },
        getPrice() {
            const attr = document.getElementById("text");
            window.showLoader();
            let firstname = this.form.first_name.trim();
            let lastname = this.form.last_name.trim();
            this.form.price  = 0; // mandatory for create order
            this.form.cabin_code = 'B'; // mandatory for create order
            this.form.currency = 'EUR';
            this.form.first_name = firstname;
            this.form.last_name = lastname;
            let messageSuccess;
            this.form.post('/api/cruisePrice/').then(( response ) => {
                if (response.data && response.data.message ) {
                    let result = response.data.message;
                    if (result.price && typeof result.price !== 'undefined') {
                        this.form.price = result.price;
                    }
                    if (result.cabinCode && typeof result.cabinCode !== 'undefined' && result.cabinCode.length > 0) {
                        this.form.cabin_code = result.cabinCode;
                    }
                    if (result.currency && typeof result.currency !== 'undefined' && result.currency.length > 0) {
                        this.form.currency = result.currency;
                    }
                    if (response.data.success) {
                        messageSuccess = response.data.success;
                    }
                    if (!messageSuccess) {
                        if (typeof response.data !== 'undefined' && typeof (response.data.message) !== 'undefined' && typeof response.data.data !== 'undefined') {
                            attr.innerHTML = JSON.stringify(response.data.message) + ' ' +JSON.stringify(response.data.data); // @todo à retirer apres tests
                        }
                    }
                    this.createOrder();
                } else {
                    this.createOrder(); //pas de response api, on crée le devis quand même
                }
            }).catch(function(error) {
                attr.innerHTML = error ?? 'An error occured';
                this.createOrder();
            })

            if (this.form.newsletter === true) {
                this.suscribeNewsletter(this.form.email);
            }
        },
        createOrder() {
            this.form.post('/quote/')
                .then(( response ) => {
                    let messageSuccess;
                    let attr = document.getElementById("text");
                    if (response.data) {
                        let data = response.data;
                        if (typeof data.message !== undefined && typeof data.message.success !== undefined) {
                            messageSuccess = response.data.message.success;
                        }
                        if (messageSuccess === false
                            && typeof data.message.data !== 'undefined'
                            && data.message.message
                        ) {
                            attr.innerHTML = JSON.stringify(data.message.message) + ' ' +JSON.stringify(data.message.data);
                        } else {
                            const reference = data.message.reference ?? '';
                            const orderPath = typeof data.message.market !== 'undefined' ? (data.message.market.toLowerCase() === 'fr' ? 'devis' : 'presupuesto') : 'devis';
                            if (typeof reference !== 'undefined' && reference.length > 0) {
                                window.location.href = `${this.hostname}/${orderPath}/${data.message.market.toUpperCase()}/${reference}`;
                            } else {
                                attr.innerHTML = 'An error occured, please contact client service';
                            }
                        }
                    }
                window.hideLoader();
            })
        },
        suscribeNewsletter(email) {
          let messages = {
            success: {
              fr: 'Un email de confirmation vous a été envoyé',
              es: 'Un email de confirmación ha sido enviado',
              it: 'Una email di conferma è stato inviato',
              en: 'A confirmation email has been sent'
            },
            error: {
              fr: 'Une erreur est survenue',
              es: 'Se ha producido un error',
              it: 'Si è verificato un errore',
              en: 'An error has occurred'
            }
          };
          let lang = document.documentElement.lang;
          let attr = document.getElementById("text");
          axios.post('/subscribe-newsletter?email=' + email)
              .then((response) => {
                attr.innerHTML = messages.success[lang] ?? messages.success['fr'];
              }).catch((e) => {
                attr.innerHTML = (messages.error[lang] ?? messages.error['fr']);
                console.error(e.message ?? '')
            });
        }
    }
}

/**
 * username validation
 * @param name
 * @returns {boolean}
 */
export function validName(name) {
    name = name.trim();
    let validNamePattern = new RegExp("^[a-zA-Z]+(?:[-'\\s][a-zA-Z-]+)*$");
    if (validNamePattern.test(name)){
        return true;
    }
    return false;
}
</script>
