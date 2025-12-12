<template>
    <h1 v-if="!onlyengine" class="lg:block text-2xl md:text-4xl font-semibold text-darker-blue mt-6 base">{{ $t('filter')}}</h1>
    <SearchEngine ref="searchEngine" :companies="companies" :companiestoselect="companiestoselect" :lang="langmin"
                  :date="date" :datestoselect="datestoselect" :sorttoselect="sorttoselect"
                  :destinations="destinations" :destinationstoselect="destinationstoselect" :duration="duration"
                  :ports="ports" :portstoselect="portstoselect" :ships="ships" :shipstoselect="shipstoselect" :countriestoselect="countriestoselect"
                  :countries="countries" :countcruises="countcruises" :emptyseopagecountsearchedcruises="emptyseopagecountsearchedcruises" :budgets="budgets"
                  @enableSearch="onlyengine = 0" @paginateResult="cruises = cruises.concat($event)"
                  @toggleVisible="visible = !visible" @updateResult="cruises = $event.cruises; countcruises = $event.countCruises; emptyseopagecountsearchedcruises = $event.emptySeoPageCountSearchedCruises;" @filterDate="filterDate($event)"/>
    <h2 v-if="countcruises && !onlyengine || (emptyseopagecountsearchedcruises > 0 && emptyseopagecountsearchedcruises < 5000)" class="text-lg lg:text-xl base">
        {{ countcruises === 0 && emptyseopagecountsearchedcruises ? emptyseopagecountsearchedcruises : countcruises }} {{ $t('cruises_match_your_search') }}
    </h2>
    <div v-else-if="!countcruises">
        <h2 class="text-lg lg:text-xl base">{{ $t('no_result_found') }}</h2>
        <h2 class="text-base lg:text-lg base">{{ $t('best_cruises') }}</h2>
    </div>
    <div class="text-dark-blue base">
        <div v-for="cruise in cruises" v-if="!onlyengine || (emptyseopagecountsearchedcruises && emptyseopagecountsearchedcruises > 0)" :class="{'invisible' : !visible}"
             class="shadow-lg my-10 text-darker-blue">
            <div class="hidden lg:grid lg:grid-cols-3">
                <div class="relative">
                    <div class="glide glide__search">
                        <div class="glide__track" data-glide-el="track">
                            <ul class="glide__slides">
                                <li v-for="slide in getCarousel(cruise.itinerary, cruise.ship)" class="glide__slide h-auto">
                                    <img :src="slide.image"
                                         :alt="getImgAlt(cruise, slide.image)"
                                         class="h-full object-fit overflow-x-hidden" onerror="if (this.src != '/img/default/image-non-disponible.webp') this.src='/img/default/image-non-disponible.webp';"/>
                                    <div class="absolute text-white bottom-0 pl-3 bg-gradient-to-t w-full from-black text-base">
                                        {{ slide.name }}
                                    </div>
                                </li>
                            </ul>
                        </div>
                        <div class="glide__arrows" data-glide-el="controls">
                            <button class="glide__arrow glide__arrow--left" data-glide-dir="<">
                                <span class="material-icons">
                                        chevron_left
                                </span>
                            </button>
                            <button class="glide__arrow glide__arrow--right" data-glide-dir=">">
                                <span class="material-icons">
                                        chevron_right
                                </span>
                            </button>
                        </div>
                        <div class="glide__bullets" data-glide-el="controls[nav]">
                            <button v-for="(slide, index) in getCarousel(cruise.itinerary, cruise.ship)" :data-glide-dir="'=' + index"
                                    class="glide__bullet"></button>
                        </div>
                    </div>
                    <div class="absolute bg-white left-0 top-0 ml-2 mt-2 p-2 opacity-75 text-xl cursor-pointer"
                         x-on:click="$dispatch('open');" v-on:click="setItinerarySlideOver(cruise.itinerary)">
                        {{$t('See_the_route')}}
                    </div>
                </div>
                <div class="col-span-2 pt-1 px-3">
                    <div class="grid grid-cols-3">
                        <div class="col-span-2 mb-2">
                            <div>
                                <h3 class="font-semibold text-xl text-2xl" v-if="cruise.destination.code === 'LA'">
                                    <span class="text-xl font-normal lowercase">{{ cruise.itinerary.duration + 1}} {{$t('Days')}}</span> - {{$t('Of')}} {{ cruise.itinerary.departure_port['name_' + this.langmin] }} {{$t('To')}}  {{ cruise.itinerary.arrival_port['name_' + this.langmin] }}
                                </h3>
                                <h3 class="font-semibold text-xl text-2xl" v-else-if="cruise.destination.code === 'NA' && cruise.itinerary.duration < 100">
                                    <span class="text-xl font-normal lowercase">{{ cruise.itinerary.duration + 1}} {{$t('Days')}}</span> - {{$t('Long_trip')}} {{$t('Of')}} {{ cruise.itinerary.departure_port['name_' + this.langmin] }} {{$t('To')}} {{ cruise.itinerary.arrival_port['name_' + this.langmin] }}
                                </h3>
                                <h3 class="font-semibold text-xl text-2xl" v-else>
                                    <span class="text-xl font-normal lowercase">{{ cruise.itinerary.duration + 1}} {{$t('Days')}}</span> - {{ cruise.company.code === "MSC" || cruise.company.code === "MSCYC" ? getDestinationFromCodeAndCompany(cruise.destination.company_destination_code, cruise.company.code, cruise.departures) : cruise.destination['title_' + langmin] ?? $t('destination') }}
                                </h3>
                            </div>
                            <p class="text-sm italic">
                                {{ getPortNames(cruise.itinerary.steps, 80) }}
                            </p>
                        </div>
                        <div class="grid grid-cols-2">
                            <div></div>
                            <div v-if="cruise.company.code === 'MSC'">
                                <img v-if="this.langmin !== 'fr'" :src="'https://starcroisieres.com/img/admin/companies/' + specificimgcompany.msc" />
                                <img v-else :src="'https://starcroisieres.com/img/admin/companies/' + cruise.company.img"/>
                            </div>
                            <div v-else-if="cruise.company.code === 'COSTA'">
                                <img v-if="this.langmin !== 'fr'" :src="'https://starcroisieres.com/img/admin/companies/' + specificimgcompany.costa" />
                                <img v-else :src="'https://starcroisieres.com/img/admin/companies/' + cruise.company.img"/>
                            </div>
                            <div v-else>
                                <img :src="'https://starcroisieres.com/img/admin/companies/' + cruise.company.img"/>
                            </div>
                        </div>
                        <div>
                            <p class="mb-1 flex">
                                <svg class="w-5 mr-2" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="anchor" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512" width="24" height="24"><path fill="currentColor" d="M12.971 352h32.394C67.172 454.735 181.944 512 288 512c106.229 0 220.853-57.38 242.635-160h32.394c10.691 0 16.045-12.926 8.485-20.485l-67.029-67.029c-4.686-4.686-12.284-4.686-16.971 0l-67.029 67.029c-7.56 7.56-2.206 20.485 8.485 20.485h35.146c-20.29 54.317-84.963 86.588-144.117 94.015V256h52c6.627 0 12-5.373 12-12v-40c0-6.627-5.373-12-12-12h-52v-5.47c37.281-13.178 63.995-48.725 64-90.518C384.005 43.772 341.605.738 289.37.01 235.723-.739 192 42.525 192 96c0 41.798 26.716 77.35 64 90.53V192h-52c-6.627 0-12 5.373-12 12v40c0 6.627 5.373 12 12 12h52v190.015c-58.936-7.399-123.82-39.679-144.117-94.015h35.146c10.691 0 16.045-12.926 8.485-20.485l-67.029-67.029c-4.686-4.686-12.284-4.686-16.971 0L4.485 331.515C-3.074 339.074 2.28 352 12.971 352zM288 64c17.645 0 32 14.355 32 32s-14.355 32-32 32-32-14.355-32-32 14.355-32 32-32z" class=""></path></svg>
                                <span class="font-semibold">{{ cruise.itinerary.departure_port['name_' + this.langmin] }}</span>{{ cruise.itinerary.departure_port.country ? ', ' + (cruise.itinerary.departure_port.country['name_' + this.langmin] ?? cruise.itinerary.departure_port.country.name) : ''}}
                            </p>
                            <div class="flex space-x-1">
                                <svg fill="none" viewBox="0 0 24 24" width="22" xmlns="http://www.w3.org/2000/svg">
                                    <path clip-rule="evenodd" d="M10 1C8.89543 1 8 1.89543 8 3V6H6C4.89543 6 4 6.89543 4 8V13C4 13.0335 4.00164 13.0666 4.00486 13.0993C3.72437 13.0809 3.43557 13.0509 3.13755 13.0095C2.78898 12.9611 2.44062 13.0995 2.22027 13.3739C1.99992 13.6483 1.94003 14.0183 2.06256 14.3482L4.53315 20.9998L4.49998 21C3.45179 21 2.99998 20.3556 2.99998 20C2.99998 19.4477 2.55227 19 1.99998 19C1.4477 19 0.999985 19.4477 0.999985 20C0.999985 21.8536 2.78675 23 4.49998 23C5.40393 23 6.32835 22.6808 6.99999 22.1071C7.67162 22.6808 8.59604 23 9.49998 23C10.4039 23 11.3283 22.6808 12 22.1071C12.6716 22.6808 13.596 23 14.5 23C15.4039 23 16.3283 22.6808 17 22.1071C17.6716 22.6808 18.596 23 19.5 23C21.2132 23 23 21.8536 23 20C23 19.4477 22.5523 19 22 19C21.4477 19 21 19.4477 21 20C21 20.3556 20.5482 21 19.5 21L19.4668 20.9998L21.9374 14.3482C22.0599 14.0183 22 13.6483 21.7797 13.3739C21.5594 13.0995 21.211 12.9611 20.8624 13.0095C20.5644 13.0509 20.2756 13.0809 19.9951 13.0993C19.9984 13.0666 20 13.0335 20 13V8C20 6.89543 19.1046 6 18 6H16V3C16 1.89543 15.1046 1 14 1H10ZM14 6V3H10V6H14ZM9 8H6V13L5.99997 13.0079C6.50436 12.9192 6.98319 12.7776 7.44451 12.5804C8.70387 12.0423 9.92703 11.05 11.2082 9.3892C11.3975 9.14376 11.69 9 12 9C12.31 9 12.6024 9.14376 12.7918 9.3892C14.0729 11.05 15.2961 12.0423 16.5555 12.5804C17.0168 12.7776 17.4956 12.9192 18 13.0079L18 13V8H15H9ZM17.8807 19.526L19.5174 15.1195C18.2039 15.1386 16.9623 14.9293 15.7695 14.4196C14.4111 13.839 13.1782 12.8954 12 11.5693C10.8218 12.8954 9.5889 13.839 8.23046 14.4196C7.03765 14.9293 5.79609 15.1386 4.48254 15.1195L6.11925 19.526C6.28815 19.2128 6.61922 19 6.99998 19C7.55227 19 7.99998 19.4477 7.99998 20C7.99998 20.3556 8.45179 21 9.49998 21C10.5482 21 11 20.3556 11 20C11 19.4477 11.4477 19 12 19C12.5523 19 13 19.4477 13 20C13 20.3556 13.4518 21 14.5 21C15.5482 21 16 20.3556 16 20C16 19.4477 16.4477 19 17 19C17.3808 19 17.7118 19.2128 17.8807 19.526Z"
                                          fill="#000000"
                                          fill-rule="evenodd"/>
                                </svg>
                                <p>{{ cruise.ship.name }}</p>
                            </div>
                            <div class="flex space-x-1 mt-1">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="w-6 h-6">
                                    <path stroke-linecap="round" stroke-linejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                <p>{{ cruise.itinerary.duration + 1 }} {{$t('Days')}} / {{ cruise.itinerary.duration }} {{$t('Nights')}}</p>
                            </div>
                        </div>
                        <div>
                            <h4 class="mb-2 text-red-400">
                                {{$t('Benefits_while_cruising')}}
                            </h4>
                            <div>
                                <div v-for="advantage in cruise.company.advantages"
                                     class="flex space-x-2 text-dark-blue text-base font-light">
                                    <span class="material-icons text-base">
                                        {{ advantage.icon }}
                                    </span>
                                    <p>{{ advantage['title_'+this.langmin] ?? advantage.title_fr }}</p>
                                </div>
                            </div>
                            <p class="cursor-pointer mt-4 text-primary font-semibold hover:underline"
                               x-on:click="$dispatch('open-advantages')"
                               v-on:click="setAdvantagesSlideOver(cruise.company.advantages)">
                                {{$t('Discover_all_the_advantages')}}
                            </p>
                        </div>
                        <div>
                            <div>
                                <div class="grid grid-cols-1 mt-2 bg-sc-orange">
                                    <div></div>
                                    <p class="bg-white text-sc-orange text-center">{{$t('Starting_at')}}</p>
                                    <div></div>
                                    <p class="bg-sc-orange text-white text-center">
                                        <span v-if="market == 'fr'" class="text-4xl font-medium">{{ Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', minimumFractionDigits: 0 }).format(cruise.price) }}</span>
                                        <span v-else-if="market === 'al'" class="text-4xl font-medium">{{ Intl.NumberFormat('us-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0 }).format(Math.round(cruise.price_es * 1.08)) }}</span>
                                        <span v-else class="text-4xl font-medium">{{ Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR', minimumFractionDigits: 0 }).format(cruise.price_es) }}</span>
                                        <span class="text-base">{{$t('Person')}}</span>
                                    </p>
                                </div>
                                <div class="bg-blue-price p-2 mt-1 text-primary w-full text-center" v-if="langmin !== 'es'">
                                  <div>
                                    Réservez aujourd'hui ! <br>Payez en
                                    <span class="font-semibold">4</span> {{$t('Or')}} <span class="font-semibold">10</span> mensualités
                                  </div>
                                </div>
                            </div>
                        </div>
                        <div class="col-span-2">
                            <div>
                                {{$t('Next_departure_dates')}}
                            </div>
                            <div class="flex mt-2 pb-4">
                                <div class="flex space-x-1">
                                    <button @click="handleClick(this.getProductUrl(cruise.itinerary.code, {date : moment(departure).format('YYYY-MM-DD')}))"
                                        v-for="departure in getFourDate(cruise, this.selectedDate)"
                                        class="border border-dark-blue p-1 text-center hover:border-sc-orange cursor-pointer h-full w-[79px]">
                                        {{ moment(departure).format('DD MMM Y') }}
                                    </button>
                                </div>
                                <button @click="resetSelectedDate(), handleClick(this.getProductUrl(cruise.itinerary.code))" class="hover:underline text-primary ml-3 my-auto">
                                    {{$t('See_all_dates')}}
                                </button>
                            </div>
                        </div>
                        <div class="mt-4 w-full">
                            <button @click="resetSelectedDate(), handleClick(this.getProductUrl(cruise.itinerary.code))" class="block text-center bg-red-600 text-white text-xl p-2 mt-2 w-full">
                                {{$t('See_the_cruise')}}
                            </button>
                            <div v-if="this.user" class="grid grid-cols-2 mt-2 w-full gap-2">
                                <div class="block text-center bg-sc-orange text-white text-xl p-2 w-full cursor-pointer" v-on:click="updateTopItinerary(cruise.itinerary.code)">
                                    Update Top (<span :id="'top_value_desk-' + cruise.itinerary.code">{{ cruise.top[this.lang.toLowerCase()] ?? '0' }}</span>)
                                </div>
                                <div class="block text-center bg-red-600 text-white text-xl p-2 w-full cursor-pointer" v-on:click="removeTopItinerary(cruise.itinerary.code)">
                                    Remove Top
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="lg:hidden">
                <div class="relative">
                    <div class="glide glide__search">
                        <div class="glide__track" data-glide-el="track">
                            <ul class="glide__slides">
                                <li v-for="slide in getCarousel(cruise.itinerary, cruise.ship)" class="glide__slide h-auto">
                                    <img :src="slide.image" class="w-full object-fit" onerror="if (this.src != '/img/default/image-non-disponible.webp') this.src='/img/default/image-non-disponible.webp';"/>
                                </li>
                            </ul>
                        </div>
                        <div class="glide__bullets" data-glide-el="controls[nav]">
                            <button v-for="(slide, index) in getCarousel(cruise.itinerary, cruise.ship)" :data-glide-dir="'=' + index"
                                    class="glide__bullet"></button>
                        </div>
                    </div>
                    <div class="absolute bg-white top-0 left-0 ml-2 mt-2 p-2 opacity-75">
                        <div v-if="cruise.company.code === 'MSC'">
                            <img v-if="this.langmin !== 'fr'" :src="'https://starcroisieres.com/img/admin/companies/' + specificimgcompany.msc" class="w-20 col-span-2 my-auto ml-auto lg:hidden"/>
                            <img v-else :src="'https://starcroisieres.com/img/admin/companies/' + cruise.company.img" class="w-20 col-span-2 my-auto ml-auto lg:hidden"/>
                        </div>
                        <div v-else-if="cruise.company.code === 'COSTA'">
                            <img v-if="this.langmin !== 'fr'" :src="'https://starcroisieres.com/img/admin/companies/' + specificimgcompany.costa" class="w-20 col-span-2 my-auto ml-auto lg:hidden"/>
                            <img v-else :src="'https://starcroisieres.com/img/admin/companies/' + cruise.company.img" class="w-20 col-span-2 my-auto ml-auto lg:hidden"/>
                        </div>
                        <div v-else>
                            <img :src="'https://starcroisieres.com/img/admin/companies/' + cruise.company.img" class="w-20 col-span-2 my-auto ml-auto lg:hidden"/>
                        </div>
                    </div>
                    <div class="absolute bg-white top-0 right-0 mr-2 mt-2 p-2 opacity-75" x-on:click="$dispatch('open')"
                         v-on:click="setItinerarySlideOver(cruise.itinerary)">
                        {{$t('See_the_route')}}
                    </div>
                </div>
                <div class="px-3 pb-2">
                    <div class="grid grid-cols-5 pt-1">
                        <h4 class="col-span-full lg:col-span-3 text-lg font-semibold" v-if="cruise.destination.code === 'LA'">
                          <span class="text-sm font-normal lowercase">{{ cruise.itinerary.duration + 1}} {{$t('Days')}} - </span>
                          {{$t('Of')}} {{ cruise.itinerary.departure_port['name_' + this.langmin] }} {{$t('To')}}  {{ cruise.itinerary.arrival_port['name_' + this.langmin] }}
                        </h4>
                        <h4 class="col-span-full lg:col-span-3 text-lg font-semibold" v-else>
                          <span class="text-sm font-normal lowercase">{{ cruise.itinerary.duration + 1}} {{$t('Days')}} - </span>
                          {{ cruise.company.code === "MSC" ? getDestinationFromCodeAndCompany(cruise.destination.company_destination_code, cruise.company.code, cruise.departures) :  cruise.destination['title_' + langmin] ?? $t('destination') }}
                        </h4>
                        <img :src="'https://starcroisieres.com/img/admin/companies/' + cruise.company.img"
                             class="col-span-2 my-auto ml-auto hidden lg:block"/>
                    </div>
                    <p class="text-sm italic">
                      {{ getPortNames(cruise.itinerary.steps, 42) }}
                    </p>
                    <div class="flex space-x-1 text-sm mt-2">
                      <svg class="w-5" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="anchor" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512" width="24" height="24"><path fill="currentColor" d="M12.971 352h32.394C67.172 454.735 181.944 512 288 512c106.229 0 220.853-57.38 242.635-160h32.394c10.691 0 16.045-12.926 8.485-20.485l-67.029-67.029c-4.686-4.686-12.284-4.686-16.971 0l-67.029 67.029c-7.56 7.56-2.206 20.485 8.485 20.485h35.146c-20.29 54.317-84.963 86.588-144.117 94.015V256h52c6.627 0 12-5.373 12-12v-40c0-6.627-5.373-12-12-12h-52v-5.47c37.281-13.178 63.995-48.725 64-90.518C384.005 43.772 341.605.738 289.37.01 235.723-.739 192 42.525 192 96c0 41.798 26.716 77.35 64 90.53V192h-52c-6.627 0-12 5.373-12 12v40c0 6.627 5.373 12 12 12h52v190.015c-58.936-7.399-123.82-39.679-144.117-94.015h35.146c10.691 0 16.045-12.926 8.485-20.485l-67.029-67.029c-4.686-4.686-12.284-4.686-16.971 0L4.485 331.515C-3.074 339.074 2.28 352 12.971 352zM288 64c17.645 0 32 14.355 32 32s-14.355 32-32 32-32-14.355-32-32 14.355-32 32-32z" class=""></path></svg>
                      <p class="text-sm font-semibold">
                          {{ cruise.itinerary.departure_port['name_' + this.langmin] }}
                      </p>
                    </div>
                    <div class="flex space-x-1 text-sm">
                      <svg fill="none" viewBox="0 0 24 24" width="22" xmlns="http://www.w3.org/2000/svg">
                        <path clip-rule="evenodd" d="M10 1C8.89543 1 8 1.89543 8 3V6H6C4.89543 6 4 6.89543 4 8V13C4 13.0335 4.00164 13.0666 4.00486 13.0993C3.72437 13.0809 3.43557 13.0509 3.13755 13.0095C2.78898 12.9611 2.44062 13.0995 2.22027 13.3739C1.99992 13.6483 1.94003 14.0183 2.06256 14.3482L4.53315 20.9998L4.49998 21C3.45179 21 2.99998 20.3556 2.99998 20C2.99998 19.4477 2.55227 19 1.99998 19C1.4477 19 0.999985 19.4477 0.999985 20C0.999985 21.8536 2.78675 23 4.49998 23C5.40393 23 6.32835 22.6808 6.99999 22.1071C7.67162 22.6808 8.59604 23 9.49998 23C10.4039 23 11.3283 22.6808 12 22.1071C12.6716 22.6808 13.596 23 14.5 23C15.4039 23 16.3283 22.6808 17 22.1071C17.6716 22.6808 18.596 23 19.5 23C21.2132 23 23 21.8536 23 20C23 19.4477 22.5523 19 22 19C21.4477 19 21 19.4477 21 20C21 20.3556 20.5482 21 19.5 21L19.4668 20.9998L21.9374 14.3482C22.0599 14.0183 22 13.6483 21.7797 13.3739C21.5594 13.0995 21.211 12.9611 20.8624 13.0095C20.5644 13.0509 20.2756 13.0809 19.9951 13.0993C19.9984 13.0666 20 13.0335 20 13V8C20 6.89543 19.1046 6 18 6H16V3C16 1.89543 15.1046 1 14 1H10ZM14 6V3H10V6H14ZM9 8H6V13L5.99997 13.0079C6.50436 12.9192 6.98319 12.7776 7.44451 12.5804C8.70387 12.0423 9.92703 11.05 11.2082 9.3892C11.3975 9.14376 11.69 9 12 9C12.31 9 12.6024 9.14376 12.7918 9.3892C14.0729 11.05 15.2961 12.0423 16.5555 12.5804C17.0168 12.7776 17.4956 12.9192 18 13.0079L18 13V8H15H9ZM17.8807 19.526L19.5174 15.1195C18.2039 15.1386 16.9623 14.9293 15.7695 14.4196C14.4111 13.839 13.1782 12.8954 12 11.5693C10.8218 12.8954 9.5889 13.839 8.23046 14.4196C7.03765 14.9293 5.79609 15.1386 4.48254 15.1195L6.11925 19.526C6.28815 19.2128 6.61922 19 6.99998 19C7.55227 19 7.99998 19.4477 7.99998 20C7.99998 20.3556 8.45179 21 9.49998 21C10.5482 21 11 20.3556 11 20C11 19.4477 11.4477 19 12 19C12.5523 19 13 19.4477 13 20C13 20.3556 13.4518 21 14.5 21C15.5482 21 16 20.3556 16 20C16 19.4477 16.4477 19 17 19C17.3808 19 17.7118 19.2128 17.8807 19.526Z"
                              fill="#000000"
                              fill-rule="evenodd"/>
                      </svg>
                      <p class="font-semibold">{{ cruise.ship.name }}</p>
                    </div>
                    <div class="text-red-400 font-semibold underline mt-2" x-on:click="$dispatch('open-advantages')"
                         v-on:click="setAdvantagesSlideOver(cruise.company.advantages)">
                        {{$t('Discover_all_the_advantages')}}
                    </div>
                    <div class="space-y-1">
                        <p class="bg-sc-orange text-white text-center">
                            <span v-if="market == 'fr'" class="text-2xl font-semibold">{{ Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', minimumFractionDigits: 0 }).format(cruise.price) }}</span>
                            <span v-else class="text-2xl font-semibold">{{ Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', minimumFractionDigits: 0 }).format(cruise.price_es) }}</span>
                            <span class="text-base">{{$t('Person')}}</span>
                        </p>
                        <div class="bg-blue-price p-2 mt-1 text-primary w-full text-center">
                            {{$t('Possibility_to_pay_in')}}
                            <span class="font-semibold">4x</span> {{$t('Or')}} <span class="font-semibold">10x</span>
                        </div>
                        <div class="flex space-x-1">
                            <button @click="handleClick(this.getProductUrl(cruise.itinerary.code, {date : moment(departure).format('YYYY-MM-DD')}))"
                                    v-for="departure in getFourDate(cruise, this.selectedDate)"
                                    class="border border-dark-blue p-1 text-center hover:border-sc-orange cursor-pointer h-full w-[79px] text-sm">
                                {{ moment(departure).format('DD MMM Y') }}
                            </button>
                        </div>
                        <button @click="handleClick(this.getProductUrl(cruise.itinerary.code))" class="hover:underline text-primary pt-2 my-auto underline font-bold">
                            {{$t('See_all_dates')}}
                        </button>
                    </div>
                    <div class="mt-4">
                        <button @click="handleClick('/croisiere/' + cruise.itinerary.code)" class="w-full bg-red-600 text-white text-xl p-2 mt-2 block text-center">
                            {{$t('See_the_cruise')}}
                        </button>
                        <div v-if="this.user" class="grid grid-cols-2 mt-2 w-full gap-2">
                            <div class="block text-center bg-sc-orange text-white text-xl p-2 w-full cursor-pointer" v-on:click="updateTopItinerary(cruise.itinerary.code)">
                                Update Top (<span :id="'top_value_mob-' + cruise.itinerary.code">{{ cruise.top[this.lang.toLowerCase()] ?? '0' }}</span>)
                            </div>
                            <div class="block text-center bg-red-600 text-white text-xl p-2 w-full cursor-pointer" v-on:click="removeTopItinerary(cruise.itinerary.code)">
                                Remove Top
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <div v-if="!onlyengine || (emptyseopagecountsearchedcruises && emptyseopagecountsearchedcruises > 0)" class="w-full place-items-center grid">
        <button class="relative items-center bg-sc-orange px-5 py-2 text-white flex justify-center align-middle" v-on:click="paginate">
          <div class="w-full h-full">
            {{$t('See_more')}}
          </div>
          <div class="absolute w-full h-full bg-black opacity-10 flex justify-center load-btn hidden">
            <svg aria-hidden="true" class="h-full aspect-square text-gray-100 animate-spin fill-gray-900 p-1" viewBox="0 0 100 101" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z" fill="currentColor"/>
              <path d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z" fill="currentFill"/>
            </svg>
          </div>
        </button>
    </div>
    <Steps ref="steps" :lang="lang"/>
    <Advantages ref="advantages"  :langmin="langmin" />
</template>

<script>
import moment from 'moment';
import SearchEngine from "./components/SearchEngine.vue";
import Glide from "@glidejs/glide";
import Steps from "./Steps.vue";
import Advantages from "./Advantages.vue";
import {isEmpty} from "lodash";

export default {
    components: {Steps, SearchEngine, Advantages},
    props: {
        cruises: Array,
        countries: Array,
        destinations: Array,
        ports: Array,
        companies: Array,
        ships: Array,
        duration: Array,
        date: Array,
        budgets: Array,
        visible: Boolean,
        onlyengine: Number,
        companiestoselect: Array,
        destinationstoselect: Array,
        portstoselect: Array,
        shipstoselect: Array,
        datestoselect: Array,
        specificimgcompany: Object,
        sorttoselect: String,
        countriestoselect: Array,
        countCruises: Array,
        market: String,
        lang: String,
        langmin: String,
        user: Object,
        countcruises: Number,
        emptyseopagecountsearchedcruises: Number
    },
    data() {
        return {
            page: 1,
            selectedDate: "",
            params: {},
        }
    },
    mounted() {
        this.initGlide();
    },
    updated() {
        this.initGlide();
    },
    methods: {
        moment(date, format = null) {
            switch (this.langmin) {
                case 'fr':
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
                    break;
                case 'es':
                    moment.updateLocale('es', {
                        months: 'enero_febrero_marzo_abril_mayo_junio_julio_agosto_septiembre_octubre_noviembre_diciembre'.split('_'),
                        monthsShort: 'ene_feb_mar_abr_mayo_jun_jul_ago_sept_oct_nov_dic'.split('_'),
                        monthsParseExact: true,
                        weekdays: 'domingo_lunes_martes_miércoles_jueves_viernes_sábado'.split('_'),
                        weekdaysShort: 'dom._lun._mar._mié._jue._vie._sáb.'.split('_'),
                        weekdaysMin: 'Do_Lu_Ma_Mi_Ju_Vi_Sá'.split('_'),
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
                            sameDay: '[Hoy en] LT',
                            nextDay: '[Mañana a las] LT',
                            nextWeek: 'dddd [a] LT',
                            lastDay: '[Ayer en] LT',
                            lastWeek: 'dddd [el último en] LT',
                            sameElse: 'L'
                        },
                        relativeTime: {
                            future: 'en %s',
                            past: 'hay %s',
                            s: 'unos segundos',
                            m: 'un minuto',
                            mm: '%d minutos',
                            h: 'una hora',
                            hh: '%d horas',
                            d: 'un día',
                            dd: '%d días',
                            M: 'un mes',
                            MM: '%d mes',
                            y: 'un año',
                            yy: '%d años'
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
                    break;
                case 'it':
                    moment.updateLocale('it', {
                        months: 'gennaio_febbraio_marzo_aprile_maggio_giugno_luglio_agosto_settembre_ottobre_novembre_dicembre'.split('_'),
                        monthsShort: 'gen_feb_mar_apr_mag_giu_lug_ago_set_otto_nov_dic'.split('_'),
                        monthsParseExact: true,
                        weekdays: 'domenica_lunedì_martedì_mercoledì_giovedì_venerdì_sabato'.split('_'),
                        weekdaysShort: 'dom._lun._mar._mer._gio._ven._sab.'.split('_'),
                        weekdaysMin: 'Do_Lu_Ma_Me_Gi_Ve_Sa'.split('_'),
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
                            sameDay: '[Oggi a] LT',
                            nextDay: '[Domani alle] LT',
                            nextWeek: 'dddd [a] LT',
                            lastDay: '[Ieri a] LT',
                            lastWeek: 'dddd [ultimo a] LT',
                            sameElse: 'L'
                        },
                        relativeTime: {
                            future: 'in %s',
                            past: 'ci sono %s',
                            s: 'pochi secondi',
                            m: 'un minuto',
                            mm: '%d minuti',
                            h: 'un\'ora',
                            hh: '%d ore',
                            d: 'un giorno',
                            dd: '%d giorni',
                            M: 'un mese',
                            MM: '%d mesi',
                            y: 'un anno',
                            yy: '%d anni'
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
                    break;
                default:
                    moment.updateLocale('en', {
                        months: 'january_february_march_april_may_june_july_august_september_october_november_december'.split('_'),
                        monthsShort: 'jan_feb_mar_apr_may_june_july_aug_sept_oct_nov_dec'.split('_'),
                        monthsParseExact: true,
                        weekdays: 'sunday_monday_tuesday_wednesday_thursday_friday_saturday'.split('_'),
                        weekdaysShort: 'sun._mon._tue._wed._thu._fri._sat.'.split('_'),
                        weekdaysMin: 'Su_Mo_Tu_We_Th_Fr_Sa'.split('_'),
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
                            sameDay: '[Today in] LT',
                            nextDay: '[Tomorrow at] LT',
                            nextWeek: 'dddd [at] LT',
                            lastDay: '[Yesterday in] LT',
                            lastWeek: 'dddd [the last in] LT',
                            sameElse: 'L'
                        },
                        relativeTime: {
                            future: 'at %s',
                            past: 'there is %s',
                            s: 'few seconds',
                            m: 'a minute',
                            mm: '%d minutes',
                            h: 'an hour',
                            hh: '%d hours',
                            d: 'a day',
                            dd: '%d days',
                            M: 'a month',
                            MM: '%d month',
                            y: 'a year',
                            yy: '%d years'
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
                    break;
            }
            return moment(date, format)
        },
        handleClick(url) {
            window.open(url, '_blank');
        },
        paginate() {
            this.$refs.searchEngine.search(++this.page);
        },
        getImgAlt(cruise, image) {
            if (image.includes("igmap")) {
                return this.$t('Map_alt', {itinerary: cruise.destination['title_' + this.langmin] ?? '', duration: (cruise.itinerary.duration + 1) ?? '', ship:cruise.ship.name ?? ''});
            } else if(image.includes("ships")) {
              return cruise.ship.name ?? '';
            } else {
                return this.$t('Escale_alt') + ' ' + cruise.itinerary.departure_port['name_' + this.langmin] ?? '';
            }
        },
        getCarousel(itinerary, ship) {
            let sliders = [];
            let portVariableName = 'name';
            if (this.lang !== 'FR') {
                portVariableName = "name_" + this.langmin
            }
            let name = '';
            name = this.getPortAndCountryNameFromItinerary(itinerary.steps, 0, portVariableName);

            sliders.push({
                image: 'https://www.starcroisieres.com/img/igmap/'+this.lang+'/' + itinerary.map + '_map_900_600.png',
                name: ''
            });

            sliders.push({
                image: 'https://www.starcroisieres.com/img/admin/ports/' + itinerary?.steps[0]?.port?.image?.img_name ?? '/img/default/image-non-disponible.webp',
                name: name
            });

            sliders.push({
                image: this.getShipImage(ship?.code) ?? '/img/default/image-non-disponible.webp',
                name: ship?.name
            });

            return sliders;
        },
        getShipImage(code) {
            let image = '';
            this.ships.forEach((ship) => {
                if (ship.code === code) {
                    image = 'https://www.starcroisieres.com/img/admin/ships/' + ship.img;
                }
            });
            return image;
        },
        getPortAndCountryNameFromItinerary(steps, index, variableToGet) {
            let name = '';

            if (steps[index]?.port && steps[index]?.port[variableToGet]) {
                name = steps[index]?.port[variableToGet];
                if (steps[index]?.port.country && steps[index].port.country.hasOwnProperty(variableToGet)) {
                    name += ', ' + steps[index]?.port.country[variableToGet];
                }
            }

            return name;
        },
        getProductUrl(code, params = {}) {
          const urls = {
            'fr': '/croisiere/',
            'es': '/crucero/',
          };

          if (Object.keys(params).length === 0 && this.selectedDate.length > 0) {
              params = {
                selectedMonth: this.selectedDate[0],
              };
          }
          let queryParams = new URLSearchParams(params);
          let url = urls[this.lang.toLowerCase() ?? 'fr'] + code
          if (queryParams.toString().length > 0) {
            url += '?' + queryParams.toString();
          }
          return url;
        },
        resetSelectedDate()
        {
            this.selectedDate = "";
        },
        getFirstPortImageIndex(itinerary) {
            let i = 0;
            let indexOfFirstImageToDisplay = this.getRandomizedIndexOfFirstImage(itinerary);

            while (typeof itinerary.steps[indexOfFirstImageToDisplay] === 'undefined' ||
            typeof itinerary.steps[indexOfFirstImageToDisplay].port === 'undefined' ||
            typeof itinerary.steps[indexOfFirstImageToDisplay].port.image === 'undefined' ||
            itinerary.steps[indexOfFirstImageToDisplay].port.image === null ||
            typeof itinerary.steps[indexOfFirstImageToDisplay].port.image.img_name === 'undefined') {
                if (i > 5) {
                    break;
                }
                indexOfFirstImageToDisplay = this.getRandomizedIndexOfFirstImage(itinerary);
            }
            return indexOfFirstImageToDisplay;
        },
        getRandomizedIndexOfFirstImage(itinerary) {
            return Math.floor(Math.random() * (itinerary.steps.length));
        },
        initGlide() {
            let searchSliders = document.querySelectorAll('.glide__search');
            window.sliders = [];

            for (let i = 0; i < searchSliders.length; i++) {
                window.sliders.push(new Glide(searchSliders[i]).mount());
            }
        },
        setItinerarySlideOver(itinerary) {
            let map = itinerary.map;
            let steps = itinerary.steps;

            this.$refs.steps.update(map, steps);
        },
        setAdvantagesSlideOver(advantages) {
            this.$refs.advantages.setAdvantages(advantages);
        },
        filterDate(payload) {
            this.selectedDate = payload;
        },
        getFourDate(cruise, selectedDate) {
            let result = [];
            if (selectedDate.length > 0) {
                for (let i = 0; i < selectedDate.length; i++) {
                    cruise.departures.forEach((departure) => {
                        if (!isEmpty(departure) && selectedDate[i] === departure.slice(0, 7)) {
                            result.push(departure);
                        }
                    });
                }
                result = result.slice(0, 4);
            } else {
                result = cruise.departures.slice(0, 4);
            }
            return result.sort((a, b) => new Date(a) - new Date(b));
        },
        async updateTopItinerary(itinerary) {
            let lang = this.lang;
            // alert popup with input field popping
            let top = prompt("Enter top value (1 - 100) :", "");
            if (top == null || top == "") {
                return;
            }
            // patch top value using fetch on url /api/itinerary/{itinerary}/top/{lang}/{top}
            await fetch(
                '/api/itinerary/' + itinerary + '/top/' + lang + '/' + top,
                {
                    method: 'PATCH',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                }
            )
                .then(response => {
                    if (!response.ok) {
                        return;
                    }
                    document.getElementById('top_value_desk-' + itinerary).innerHTML = top;
                    document.getElementById('top_value_mob-' + itinerary).innerHTML = top;
                })
        },
        async removeTopItinerary(itinerary) {
            let lang = this.lang;
            let confirmation = confirm("Are you sure ?");
            if (!confirmation) {
                return;
            }
            await fetch(
                '/api/itinerary/' + itinerary + '/top/' + lang + '/0',
                {
                    method: 'PATCH',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                }
            )
                .then(response => {
                    if (!response.ok) {
                        return;
                    }
                    document.getElementById('top_value_desk-' + itinerary).innerHTML = "0";
                    document.getElementById('top_value_mob-' + itinerary).innerHTML = "0";
                })
        },
        getDestinationFromCodeAndCompany(destinationCode, companyCode, departures) {
            let codes = {
                "MSC": {
                    "BAH": {
                        "EN": "Caribbean: Bahamas",
                        "FR": "Caraïbes : Bahamas",
                        "ES": "Caribe: Bahamas",
                        "IT": "Caraibi: Bahamas"
                    },
                    "BDA": {
                        "EN": "Caribbean: Bermudas",
                        "FR": "Caraïbes : Bermudes",
                        "ES": "Caribe: Bermudas",
                        "IT": "Caraibi: Bermuda"
                    },
                    "BEA": {
                        "EN": "Brazil",
                        "FR": "Brésil",
                        "ES": "Brasil",
                        "IT": "Brasile"
                    },
                    "BLT": {
                        "EN": "Baltic Sea",
                        "FR": "Mer Baltique",
                        "ES": "Mar Báltico",
                        "IT": "Mar Baltico"
                    },
                    "CAN": {
                        "EN": "North America: Canada",
                        "FR": "Amérique du Nord : Canada",
                        "ES": "América del Norte: Canadá",
                        "IT": "Nord America: Canada"
                    },
                    "CMC": {
                        "EN": "Caribbean Mini Cruise",
                        "FR": "Mini-croisière aux Caraïbes",
                        "ES": "Minicrucero por el Caribe",
                        "IT": "Mini crociera ai Caraibi"
                    },
                    "CRB": {
                        "EN": "Caribbean",
                        "FR": "Caraïbes",
                        "ES": "Caribe",
                        "IT": "Caraibi"
                    },
                    "CRS": {
                        "EN": "Mediterrenean",
                        "FR": "Méditerranée",
                        "ES": "Mediterráneo",
                        "IT": "Mediterraneo"
                    },
                    "CSE": {
                        "EN": "Central Caribbean",
                        "FR": "Caraïbes Centrales",
                        "ES": "Caribe Central",
                        "IT": "Caraibi Centrali"
                    },
                    "ECA": {
                        "EN": "East Caribbean",
                        "FR": "Caraïbes Orientales",
                        "ES": "Caribe del Este",
                        "IT": "Caraibi Orientali"
                    },
                    "EME": {
                        "EN": "East Mediterrenean",
                        "FR": "Méditerranée Orientale",
                        "ES": "Mediterráneo Oriental",
                        "IT": "Mediterraneo Orientale"
                    },
                    "EMI": {
                        "EN": "United Arab Emirates",
                        "FR": "Émirats Arabes Unis",
                        "ES": "Emiratos Árabes Unidos",
                        "IT": "Emirati Arabi Uniti"
                    },
                    "EUA": {
                        "EN": "Mediterrenean and Atlantic",
                        "FR": "Méditerranée et Atlantique",
                        "ES": "Mediterráneo y Atlántico",
                        "IT": "Mediterraneo e Atlantico"
                    },
                    "EZA": {
                        "EN": "South Africa",
                        "FR": "Afrique du Sud",
                        "ES": "Suráfrica",
                        "IT": "Sud Africa"
                    },
                    "FJO": {
                        "EN": "Norwegian Fjords",
                        "FR": "Fjords norvégiens",
                        "ES": "Fiordos Noruegos",
                        "IT": "Fiordi Norvegesi"
                    },
                    "IST": {
                        "EN": "Event",
                        "FR": "Évènement",
                        "ES": "Evento",
                        "IT": "Evento"
                    },
                    "JAA": {
                        "EN": "Japan",
                        "FR": "Japon",
                        "ES": "Japón",
                        "IT": "Giappone"
                    },
                    "LAY": {
                        "EN": "Event",
                        "FR": "Évènement",
                        "ES": "Evento",
                        "IT": "Evento"
                    },
                    "MIN": {
                        "EN": "Mini cruise",
                        "FR": "Mini Croisière",
                        "ES": "Mini crucero",
                        "IT": "Mini Crociera"
                    },
                    "NEA": {
                        "EN": "Brazil",
                        "FR": "Brésil",
                        "ES": "Brasil",
                        "IT": "Brasile"
                    },
                    "NOE": {
                        "EN": "Northern Europe",
                        "FR": "Europe du Nord",
                        "ES": "Norte de Europa",
                        "IT": "Nord Europa"
                    },
                    "RSE": {
                        "EN": "Red Sea",
                        "FR": "Mer Rouge",
                        "ES": "Mar Rojo",
                        "IT": "Mar Rosso"
                    },
                    "SAM": {
                        "EN": "South America",
                        "FR": "Amérique du Sud",
                        "ES": "América del Sur",
                        "IT": "Sud America"
                    },
                    "SCA": {
                        "EN": "South Caribbean",
                        "FR": "Caraïbes du Sud",
                        "ES": "Caribe del Sur",
                        "IT": "Caraibi del Sud"
                    },
                    "SEA": {
                        "EN": "South America",
                        "FR": "Amérique du Sud",
                        "ES": "América del Sur",
                        "IT": "Sud America"
                    },
                    "SFR": {
                        "EN": "South Africa",
                        "FR": "Afrique du Sud",
                        "ES": "Suráfrica",
                        "IT": "Sud Africa"
                    },
                    "TRA": {
                        "EN": "Repositioning Cruise",
                        "FR": "Croisière de Repositionnement",
                        "ES": "Crucero de Reposicionamiento",
                        "IT": "Crociera di Riposizionamento"
                    },
                    "TRO": {
                        "EN": "Brazil",
                        "FR": "Brésil",
                        "ES": "Brasil",
                        "IT": "Brasile"
                    },
                    "WCA": {
                        "EN": "West Caribbean",
                        "FR": "Caraïbes de l'Ouest",
                        "ES": "Caribe del Oeste",
                        "IT": "Caraibi Occidentali"
                    },
                    "WME": {
                        "EN": "West Mediterrenean",
                        "FR": "Méditerranée Occidentale",
                        "ES": "Mediterráneo Occidental",
                        "IT": "Mediterraneo Occidentale"
                    },
                    "WOC": {
                        "EN": "World Cruise",
                        "FR": "Tour du Monde",
                        "ES": "Vuelta al Mundo",
                        "IT": "Giro del Mondo"
                    },
                    "WZA": {
                        "EN": "South Africa",
                        "FR": "Afrique du Sud",
                        "ES": "Suráfrica",
                        "IT": "Sud Africa"
                    }
                },
                "MSCYC": {
                    "BAH": {
                        "EN": "Caribbean: Bahamas",
                        "FR": "Caraïbes : Bahamas",
                        "ES": "Caribe: Bahamas",
                        "IT": "Caraibi: Bahamas"
                    },
                    "BDA": {
                        "EN": "Caribbean: Bermudas",
                        "FR": "Caraïbes : Bermudes",
                        "ES": "Caribe: Bermudas",
                        "IT": "Caraibi: Bermuda"
                    },
                    "BEA": {
                        "EN": "Brazil",
                        "FR": "Brésil",
                        "ES": "Brasil",
                        "IT": "Brasile"
                    },
                    "BLT": {
                        "EN": "Baltic Sea",
                        "FR": "Mer Baltique",
                        "ES": "Mar Báltico",
                        "IT": "Mar Baltico"
                    },
                    "CAN": {
                        "EN": "North America: Canada",
                        "FR": "Amérique du Nord : Canada",
                        "ES": "América del Norte: Canadá",
                        "IT": "Nord America: Canada"
                    },
                    "CMC": {
                        "EN": "Caribbean Mini Cruise",
                        "FR": "Mini-croisière aux Caraïbes",
                        "ES": "Minicrucero por el Caribe",
                        "IT": "Mini crociera ai Caraibi"
                    },
                    "CRB": {
                        "EN": "Caribbean",
                        "FR": "Caraïbes",
                        "ES": "Caribe",
                        "IT": "Caraibi"
                    },
                    "CRS": {
                        "EN": "Mediterrenean",
                        "FR": "Méditerranée",
                        "ES": "Mediterráneo",
                        "IT": "Mediterraneo"
                    },
                    "CSE": {
                        "EN": "Central Caribbean",
                        "FR": "Caraïbes Centrales",
                        "ES": "Caribe Central",
                        "IT": "Caraibi Centrali"
                    },
                    "ECA": {
                        "EN": "East Caribbean",
                        "FR": "Caraïbes Orientales",
                        "ES": "Caribe del Este",
                        "IT": "Caraibi Orientali"
                    },
                    "EME": {
                        "EN": "East Mediterrenean",
                        "FR": "Méditerranée Orientale",
                        "ES": "Mediterráneo Oriental",
                        "IT": "Mediterraneo Orientale"
                    },
                    "EMI": {
                        "EN": "United Arab Emirates",
                        "FR": "Émirats Arabes Unis",
                        "ES": "Emiratos Árabes Unidos",
                        "IT": "Emirati Arabi Uniti"
                    },
                    "EUA": {
                        "EN": "Mediterrenean and Atlantic",
                        "FR": "Méditerranée et Atlantique",
                        "ES": "Mediterráneo y Atlántico",
                        "IT": "Mediterraneo e Atlantico"
                    },
                    "EZA": {
                        "EN": "South Africa",
                        "FR": "Afrique du Sud",
                        "ES": "Suráfrica",
                        "IT": "Sud Africa"
                    },
                    "FJO": {
                        "EN": "Norwegian Fjords",
                        "FR": "Fjords norvégiens",
                        "ES": "Fiordos Noruegos",
                        "IT": "Fiordi Norvegesi"
                    },
                    "IST": {
                        "EN": "Event",
                        "FR": "Évènement",
                        "ES": "Evento",
                        "IT": "Evento"
                    },
                    "JAA": {
                        "EN": "Japan",
                        "FR": "Japon",
                        "ES": "Japón",
                        "IT": "Giappone"
                    },
                    "LAY": {
                        "EN": "Event",
                        "FR": "Évènement",
                        "ES": "Evento",
                        "IT": "Evento"
                    },
                    "MIN": {
                        "EN": "Mini cruise",
                        "FR": "Mini Croisière",
                        "ES": "Mini crucero",
                        "IT": "Mini Crociera"
                    },
                    "NEA": {
                        "EN": "Brazil",
                        "FR": "Brésil",
                        "ES": "Brasil",
                        "IT": "Brasile"
                    },
                    "NOE": {
                        "EN": "Northern Europe",
                        "FR": "Europe du Nord",
                        "ES": "Norte de Europa",
                        "IT": "Nord Europa"
                    },
                    "RSE": {
                        "EN": "Red Sea",
                        "FR": "Mer Rouge",
                        "ES": "Mar Rojo",
                        "IT": "Mar Rosso"
                    },
                    "SAM": {
                        "EN": "South America",
                        "FR": "Amérique du Sud",
                        "ES": "América del Sur",
                        "IT": "Sud America"
                    },
                    "SCA": {
                        "EN": "South Caribbean",
                        "FR": "Caraïbes du Sud",
                        "ES": "Caribe del Sur",
                        "IT": "Caraibi del Sud"
                    },
                    "SEA": {
                        "EN": "South America",
                        "FR": "Amérique du Sud",
                        "ES": "América del Sur",
                        "IT": "Sud America"
                    },
                    "SFR": {
                        "EN": "South Africa",
                        "FR": "Afrique du Sud",
                        "ES": "Suráfrica",
                        "IT": "Sud Africa"
                    },
                    "TRA": {
                        "EN": "Repositioning Cruise",
                        "FR": "Croisière de Repositionnement",
                        "ES": "Crucero de Reposicionamiento",
                        "IT": "Crociera di Riposizionamento"
                    },
                    "TRO": {
                        "EN": "Brazil",
                        "FR": "Brésil",
                        "ES": "Brasil",
                        "IT": "Brasile"
                    },
                    "WCA": {
                        "EN": "West Caribbean",
                        "FR": "Caraïbes de l'Ouest",
                        "ES": "Caribe del Oeste",
                        "IT": "Caraibi Occidentali"
                    },
                    "WME": {
                        "EN": "West Mediterrenean",
                        "FR": "Méditerranée Occidentale",
                        "ES": "Mediterráneo Occidental",
                        "IT": "Mediterraneo Occidentale"
                    },
                    "WOC": {
                        "EN": "World Cruise",
                        "FR": "Tour du Monde",
                        "ES": "Vuelta al Mundo",
                        "IT": "Giro del Mondo"
                    },
                    "WZA": {
                        "EN": "South Africa",
                        "FR": "Afrique du Sud",
                        "ES": "Suráfrica",
                        "IT": "Sud Africa"
                    }
                },
            };

            let suffix = "";

            if (destinationCode === "WOC") {
                if (departures.length === 1) {
                    suffix = " " + moment(departures[0]).format('Y');
                }
            }
            try {
                return codes[companyCode][destinationCode][this.lang] + suffix;
            } catch (e) {
                return destinationCode + suffix;
            }
        },
        formatPrice(num) {
            return Number(num).toLocaleString(this.langmin);
        },
        getPortNames(steps, limit) {
            let portNames = [];
            let portNameVariableBylang = 'name';

            if (this.lang !== 'FR') {
                portNameVariableBylang += '_'+this.langmin;
            }

            steps.forEach((step) => {
                if (step.port) {
                    portNames.push(step.port[portNameVariableBylang]);
                }
            })

            portNames = portNames.join(', ');
            let portNamesLength = portNames.length;

            if (portNamesLength > limit) {
                portNames = portNames.substring(0, limit).concat('...');
                portNames = portNames.substring(0, Math.min(portNames.length, portNames.lastIndexOf(" ")));
            }

            return portNames;
        }
    }
}
</script>

<style scoped>

</style>
