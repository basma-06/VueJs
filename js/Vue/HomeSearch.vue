<template>
    <div class="w-auto container mx-auto w-full hidden md:block">
        <!-- moteur de recherche mode desktop -->
        <div class="bg-white text-dark-blue text-base font-bold-500 py-4 grid grid-cols-5 px-4 relative">
            <div v-if="this.loading" class="absolute w-full h-full bg-black bg-opacity-10 flex items-center justify-center align-middle">
                <div class="w-16 h-16 mx-auto py-auto" role="status">
                    <svg aria-hidden="true" class="inline w-full h-full text-sc-orange animate-spin fill-white" viewBox="0 0 100 101" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z" fill="white"></path>
                        <path d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z" fill="#fbc756"></path>
                    </svg>
                    <span class="sr-only">Loading...</span>
                </div>
            </div>
            <div class="justify-center h-full items-center align-center border-r border-gray-200">
              <div class="p-2 flex float-left justify-between cursor-pointer text-center w-full"
                   x-on:click="$dispatch('open-search-destination'); $dispatch('close-search-main');">
                <div v-if="this.selectedDestination.length > 0" class="flex justify-between cursor-pointer">
                  <div>
                    {{ getSelectedDestination() }}
                  </div>
                  <div v-if="selectedDestination.length > 1" class="text-sm">
                    +{{ selectedDestination.length - 1 }}
                  </div>
                </div>
                <div v-else>
                  {{ $t('Destinations', lang) }}
                </div>
                <svg class="font-bold ml-3 mt-1 bi bi-chevron-down" fill="currentColor" height="12" viewBox="0 0 15 13"
                     width="15" xmlns="http://www.w3.org/2000/svg">
                  <path d="M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708z"
                        fill-rule="evenodd"/>
                </svg>
              </div>
            </div>

            <div class="justify-center h-full items-center align-center border-r border-gray-200">
              <div class="p-2 flex float-left justify-between cursor-pointer text-center w-full"
                   x-on:click="$dispatch('open-search-date'); $dispatch('close-search-main')">
                <div v-if="this.selectedDate.length > 0" class="flex justify-between cursor-pointer">
                  <div>
                    {{ getSelectedDate() }}
                  </div>
                  <div v-if="selectedDate.length > 1" class="text-sm">
                    +{{ selectedDate.length - 1 }}
                  </div>
                </div>
                <div v-else>
                  {{ $t('When', lang) }}
                </div>
                <svg class="font-bold ml-3 mt-1 bi bi-chevron-down" fill="currentColor" height="12" viewBox="0 0 15 13"
                     width="15" xmlns="http://www.w3.org/2000/svg">
                  <path d="M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708z"
                        fill-rule="evenodd"/>
                </svg>
              </div>
            </div>

            <div class="justify-center h-full items-center align-center border-r border-gray-200">
              <div class="p-2 flex float-left justify-between cursor-pointer text-center w-full"
                   x-on:click="$dispatch('open-search-port'); $dispatch('close-search-main')">
                <div v-if="this.selectedPort.length > 0" class="flex justify-between cursor-pointer">
                  <div>
                    {{ getSelectedPort() }}
                  </div>
                  <div v-if="selectedPort.length > 1" class="text-sm">
                    +{{ selectedPort.length - 1 }}
                  </div>
                </div>
                <div v-else>
                  {{ $t('Departure_port', lang) }}
                </div>
                <svg class="font-bold ml-3 mt-1 bi bi-chevron-down" fill="currentColor" height="12" viewBox="0 0 15 13"
                     width="15" xmlns="http://www.w3.org/2000/svg">
                  <path d="M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708z"
                        fill-rule="evenodd"/>
                </svg>
              </div>
            </div>

            <div class="justify-center h-full items-center align-center border-r border-gray-200">
              <div class="p-2 flex float-left justify-between cursor-pointer text-center w-full"
                   x-on:click="$dispatch('open-search-company'); $dispatch('close-search-main')">
                <div v-if="this.selectedCompany.length > 0" class="flex justify-between cursor-pointer">
                  <div>
                    {{ getSelectedCompany() }}
                  </div>
                  <div v-if="selectedCompany.length > 1" class="text-sm">
                    +{{ selectedCompany.length - 1 }}
                  </div>
                </div>
                <div v-else>
                  {{ $t('Company', lang) }}
                </div>
                <svg class="font-bold ml-3 mt-1 bi bi-chevron-down" fill="currentColor" height="12" viewBox="0 0 15 13"
                     width="15" xmlns="http://www.w3.org/2000/svg">
                  <path d="M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708z"
                        fill-rule="evenodd"/>
                </svg>
              </div>
            </div>

            <div class="float-right">
            <button id="searchButton" class="float-right px-5 p-2 text-center text-white bg-yellow-light py-3 font-bold text-sm"
                    v-on:click="search();">
              <div class="inline">
                <svg class="h-5 w-5 mr-1 inline" fill="currentColor" height="24" viewBox="0 0 20 20"
                     width="24" xmlns="http://www.w3.org/2000/svg">
                  <path clip-rule="evenodd"
                        d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z"
                        fill-rule="evenodd"></path>
                </svg>
              </div>
              <span class="hidden lg:inline-block"> {{ $t('Search', lang) }} </span>
            </button>
          </div>
          </div>
        </div>

    <!-- mode mobile -->
    <div class="w-auto container mx-auto w-full px-4 md:hidden pt-10">
        <button class="bg-sc-orange text-white p-2 mt-8 sticky bottom-2 w-full mb-2 font-bold"
                x-on:click="$dispatch('open-search-main')">
            <svg class="pt-1 bi bi-search w-6 h-7 inline" fill="currentColor" height="16" viewBox="0 0 24 24"
                 xmlns="http://www.w3.org/2000/svg">
                <path
                    d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001c.03.04.062.078.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1.007 1.007 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0z"/>
            </svg>
            {{ $t('Find_cruise', lang) }}
        </button>

    </div>

    <!-- moteur de recherche en mobile -->
    <div class="md:hidden bg-gray-100 text-darker-blue">
        <div class="fixed inset-0 z-30" x-data="{ open: false }" x-init="
                  $watch('open', value => {
                    if (value === true) { }
                    else { document.body.classList.remove('overflow-hidden') }
                  });" x-on:close-search-main.window="open = false"
             x-on:keydown.window.escape="open = false"
             x-on:open-search-main.window="open = true"
             x-show="open">
            <div class="absolute inset-0">
                <div aria-hidden="true" class="absolute inset-0 bg-gray-500 bg-opacity-75 transition-opacity"
                     x-on:click="$dispatch('close-search-main')" x-transition:enter="ease-in-out duration-500"
                     x-transition:enter-end="opacity-100" x-transition:enter-start="opacity-0"
                     x-transition:leave="ease-in-out duration-100" x-transition:leave-end="opacity-0"
                     x-transition:leave-start="opacity-100"></div>
                <section aria-labelledby="slide-over-heading" class="absolute inset-y-0 right-0 max-w-full flex">
                    <div class="w-screen max-w-md"
                         x-description="Slide-over panel, show/hide based on slide-over state." x-show="open"
                         x-transition:enter="transform transition ease-in-out duration-500 sm:duration-700"
                         x-transition:enter-end="translate-x-0" x-transition:enter-start="translate-x-full"
                         x-transition:leave="transform transition ease-in-out duration-500 sm:duration-700"
                         x-transition:leave-end="translate-x-full" x-transition:leave-start="translate-x-0">
                        <div
                            class="h-full flex flex-col py-6 bg-white shadow-xl overflow-auto content-start px-8 relative">
                            <div class="ml-3 h-7 absolute right-6 top-6">
                                <button
                                    class="bg-white rounded-md text-black-400 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                                    x-on:click="open = false">
                                    <span class="sr-only">Close panel</span>
                                    <svg aria-hidden="true" class="h-6 w-6" fill="none"
                                         stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M6 18L18 6M6 6l12 12" stroke-linecap="round" stroke-linejoin="round"
                                              stroke-width="2"></path>
                                    </svg>
                                </button>
                            </div>
                            <div class="mt-4 mb-3 text-4xl">
                                {{ $t('Find_cruise', lang) }}
                            </div>
                            <div class="relative w-full mt-8">
                                <div class="space-y-4">
                                    <div>
                                        <span v-if="this.selectedDestination.length > 0" class="md:hidden font-bold-500">
                                          {{ $t('Destinations', lang) }}
                                        </span>
                                        <div v-if="this.selectedDestination.length > 0"
                                             class="border-sc-orange border-2 p-2 flex justify-between cursor-pointer">
                                            <div class="flex space-x-1"
                                                 x-on:click="$dispatch('open-search-destination'); $dispatch('close-search-main')">
                                                <div>
                                                    {{ getSelectedDestination() }}
                                                </div>
                                                <div v-if="selectedDestination.length > 1" class="text-sm">
                                                    +{{ selectedDestination.length - 1 }}
                                                </div>
                                            </div>
                                            <div v-on:click="selectedDestination = [];">
                                                x
                                            </div>
                                        </div>
                                        <div v-else
                                             class="border-darker-blue border-2 p-2 flex justify-between cursor-pointer text-center"
                                             x-on:click="$dispatch('open-search-destination'); $dispatch('close-search-main')">
                                            {{ $t('Destinations', lang) }}
                                        </div>
                                    </div>
                                    <div>
                                      <span v-if="this.selectedDate.length > 0" class="md:hidden font-bold-500">
                                        {{ $t('Departure_dates', lang) }}
                                      </span>
                                        <div v-if="this.selectedDate.length > 0"
                                             class="border-sc-orange border-2 p-2 flex justify-between cursor-pointer">
                                            <div class="flex space-x-1"
                                                 x-on:click="$dispatch('open-search-date'); $dispatch('close-search-main')">
                                                <div>
                                                    {{ getSelectedDate() }}
                                                </div>
                                                <div v-if="selectedDate.length > 1" class="text-sm">
                                                    +{{ selectedDate.length - 1 }}
                                                </div>
                                            </div>
                                            <div v-on:click="selectedDate = [];">
                                                x
                                            </div>
                                        </div>
                                        <div v-else
                                             class="border-darker-blue border-2 p-2 flex justify-between cursor-pointer text-center"
                                             x-on:click="$dispatch('open-search-date'); $dispatch('close-search-main')">
                                            {{ $t('Departure_dates', lang) }}
                                        </div>
                                    </div>
                                    <div>
                                       <span v-if="this.selectedPort.length > 0" class="md:hidden font-bold-500">
                                        {{ $t('Departure_ports', lang) }}
                                      </span>
                                        <div v-if="this.selectedPort.length > 0"
                                             class="border-sc-orange border-2 p-2 flex justify-between cursor-pointer">
                                            <div class="flex space-x-1"
                                                 x-on:click="$dispatch('open-search-port'); $dispatch('close-search-main')">
                                                <div>
                                                    {{ getSelectedPort() }}
                                                </div>
                                                <div v-if="selectedPort.length > 1" class="text-sm">
                                                    +{{ selectedPort.length - 1 }}
                                                </div>
                                            </div>
                                            <div v-on:click="selectedPort = [];">
                                                x
                                            </div>
                                        </div>
                                        <div v-else
                                             class="border-darker-blue border-2 p-2 flex justify-between cursor-pointer text-center"
                                             x-on:click="$dispatch('open-search-port'); $dispatch('close-search-main')">
                                            {{ $t('Departure_ports', lang) }}
                                        </div>
                                    </div>
                                    <div>
                                      <span v-if="this.selectedCompany.length > 0" class="md:hidden font-bold-500">
                                          {{ $t('Companies', lang) }}
                                        </span>
                                        <div v-if="this.selectedCompany.length > 0"
                                             class="border-sc-orange border-2 p-2 flex justify-between cursor-pointer">
                                            <div class="flex space-x-1"
                                                 x-on:click="$dispatch('open-search-company'); $dispatch('close-search-main')">
                                                <div>
                                                    {{ getSelectedCompany() }}
                                                </div>
                                                <div v-if="selectedCompany.length > 1" class="text-sm">
                                                    +{{ selectedCompany.length - 1 }}
                                                </div>
                                            </div>
                                            <div v-on:click="selectedCompany = 0">
                                                x
                                            </div>
                                        </div>
                                        <div v-else
                                             class="border-darker-blue border-2 p-2 flex justify-between cursor-pointer text-center"
                                             x-on:click="$dispatch('open-search-company'); $dispatch('close-search-main')">
                                            {{ $t('Companies', lang) }}
                                        </div>
                                    </div>
                                </div>
                                <div class="mt-8 space-y-2">
                                    <button
                                        class="text-darker-blue border border-darker-blue p-2 sticky bottom-2 w-full"
                                        v-on:click="resetFilters()">
                                        <svg class="w-6 h-6 inline" fill="none" stroke="currentColor"
                                             stroke-width="1.5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M19.5 12c0-1.232-.046-2.453-.138-3.662a4.006 4.006 0 00-3.7-3.7 48.678 48.678 0 00-7.324 0 4.006 4.006 0 00-3.7 3.7c-.017.22-.032.441-.046.662M19.5 12l3-3m-3 3l-3-3m-12 3c0 1.232.046 2.453.138 3.662a4.006 4.006 0 003.7 3.7 48.656 48.656 0 007.324 0 4.006 4.006 0 003.7-3.7c.017-.22.032-.441.046-.662M4.5 12l3 3m-3-3l-3 3" stroke-linecap="round"
                                                  stroke-linejoin="round"/>
                                        </svg>
                                        {{ $t('Reset_filters', lang) }}
                                    </button>
                                    <button id="searchBtn" class="bg-sc-orange text-white p-2 sticky bottom-2 w-full font-bold"
                                            x-on:click="$dispatch('close-search-main');"
                                            v-on:click="search();">
                                        <svg class="pt-1 bi bi-search w-6 h-7 inline" fill="currentColor" height="16"
                                             viewBox="0 0 24 24"
                                             xmlns="http://www.w3.org/2000/svg">
                                            <path
                                                d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001c.03.04.062.078.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1.007 1.007 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0z"/>
                                        </svg>
                                        {{ $t('Search', lang) }}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    </div>

    <div class="absolute top-0 md:top-3/4 inset-x-0 w-auto container mx-auto w-full">

        <!-- popup destinations desktop/mobile -->
        <div class="bg-gray-100 text-darker-blue overflow-y-hidden">
            <div
                class="fixed md:absolute z-30 inset-0 md:inset-x-0 md:w-auto md:container md:w-full md:mx-auto md:mt-6"
                x-data="{ open: false }" x-init="
                      $watch('open', value => {
                        if (value === true) { }
                        else { document.body.classList.remove('overflow-hidden') }
                      });"
                x-on:close-search-destination.window="open = false"
                x-on:keydown.window.escape="open = false"
                x-on:open-search-destination.window="open = true; $dispatch('close-search-date'); $dispatch('close-search-company'); $dispatch('close-search-port');"
                x-show="open">
                <div class="absolute inset-0">
                    <div aria-hidden="true" class="absolute inset-0 bg-gray-500 bg-opacity-75 transition-opacity"
                         x-on:click="$dispatch('close-search-destination')"
                         x-transition:enter="ease-in-out duration-500"
                         x-transition:enter-end="opacity-100" x-transition:enter-start="opacity-0"
                         x-transition:leave="ease-in-out duration-500" x-transition:leave-end="opacity-0"
                         x-transition:leave-start="opacity-100"></div>
                    <section aria-labelledby="slide-over-heading" class="absolute inset-y-0 right-0 max-w-full flex">
                        <div class="w-screen"
                             x-description="Slide-over panel, show/hide based on slide-over state." x-show="open"
                             x-transition:enter="transform transition ease-in-out duration-500 sm:duration-700"
                             x-transition:enter-end="translate-x-0" x-transition:enter-start="translate-x-full"
                             x-transition:leave="transform transition ease-in-out duration-500 sm:duration-700"
                             x-transition:leave-end="translate-x-full" x-transition:leave-start="translate-x-0">
                            <div class="text-base font-bold-500 grid grid-cols-4">
                                <div class="pl-8 hidden md:block">
                                    <div class="h-0 w-0 border-x-10 border-x-transparent border-b-[12px] border-white"></div>
                                </div>
                                <div class="pl-8"></div>
                                <div class="pl-8"></div>
                                <div class="pl-8"></div>
                            </div>
                            <div
                                class="sc-panel h-full md:h-auto flex flex-col py-6 bg-white shadow-2xl overflow-auto content-start px-8 relative">
                                <div class="ml-3 h-7 absolute right-0 p-2 top-0 font-bold">
                                    <button class="bg-white rounded-md text-black-400 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                                        x-on:click="open = false;$dispatch('open-search-main')">
                                        <span class="sr-only">Close panel</span>
                                        <svg aria-hidden="true" class="h-6 w-6" fill="none"
                                             stroke="currentColor" viewBox="0 0 24 24"
                                             xmlns="http://www.w3.org/2000/svg">
                                            <path d="M6 18L18 6M6 6l12 12" stroke-linecap="round"
                                                  stroke-linejoin="round"
                                                  stroke-width="2"></path>
                                        </svg>
                                    </button>
                                </div>
                                <div class="md:hidden mt-4 mb-3 font-bold text-xl">
                                    {{ $t('Your_destination', lang) }} :
                                </div>
                                <div class="relative w-full">
                                    <div class="space-y-8">
                                        <div class="grid grid-cols-2 lg:grid-cols-6 gap-4">
                                            <div v-for="destination in myDestination">
                                                <div v-on:click="toggleDestinationCheck(destination.code)"
                                                     :class="{
                                                  'sc-borderOrange': (this.selectedDestination.length > 0 && this.selectedDestination.includes(destination.code)),
                                                  'border-[4px] border-transparent': !(this.selectedDestination.length > 0 && this.selectedDestination.includes(destination.code))
                                                }"
                                                     class="hover:opacity-80 transition duration-300 ease-in-out opacity-100">
                                                    <div
                                                        class="w-full relative max-w overflow-hidden bg-cover bg-no-repeat">
                                                        <img :alt="destination['title_' + lang]" :src="'/img/destinations/' + (destination['img_url_' + lang] ?? destination.img_url_fr)"
                                                             class="h-24"
                                                             onerror="if (this.src != '/img/default/image-non-disponible.webp') this.src='/img/default/image-non-disponible.webp'; this.alt='Image non disponible'"
                                                        />
                                                        <div
                                                            class="h-full absolute bottom-0 left-0 right-0 text-white font-semibold bg-black bg-opacity-0">
                                                          <div class="absolute top-0 left-0 bg-sc-orange p-1" :class="{'hidden': !this.selectedDestination.includes(destination.code)}">
                                                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6">
                                                              <path stroke-linecap="round" stroke-linejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                                                            </svg>
                                                          </div>
                                                            <label :for="destination.code" class="absolute bottom-0 left-1/2 transform -translate-x-1/2 pb-1 bg-gradient-to-t from-black w-full">
                                                                <p class="text-center">
                                                                    {{ destination['title_' + lang] ?? destination.title_fr }}
                                                                </p>
                                                            </label>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="mt-4 mr-3 sticky right-2 bottom-2 w-full md:w-auto flex justify-end">
                                        <button class="bg-sc-orange text-white pr-4 pl-2 py-2 md:pl-2 md:pr-4 w-full md:w-auto font-bold" x-on:click="$dispatch('close-search-destination'); $dispatch('open-search-main')">
                                            <svg class="bi bi-check w-6 h-6 inline" fill="currentColor" height="16" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg">
                                                <path d="M10.97 4.97a.75.75 0 0 1 1.07 1.05l-3.99 4.99a.75.75 0 0 1-1.08.02L4.324 8.384a.75.75 0 1 1 1.06-1.06l2.094 2.093 3.473-4.425a.267.267 0 0 1 .02-.022z"></path>
                                            </svg>
                                            {{ $t('Confirm', lang) }}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
                </div>
            </div>
        </div>

        <!-- popup des dates desktop/mobile -->
        <div class="bg-gray-100 text-darker-blue overflow-y-hidden">
            <div class="fixed md:absolute z-30 inset-0 md:inset-x-0 md:w-auto md:container md:w-full md:mx-auto md:mt-6"
                x-data="{ open: false }" x-init="
                $watch('open', value => {
                  if (value === true) { }
                  else { document.body.classList.remove('overflow-hidden') }
                });" x-on:close-search-date.window="open = false"
                x-on:keydown.window.escape="open = false"
                x-on:open-search-date.window="open = true; $dispatch('close-search-destination'); $dispatch('close-search-company'); $dispatch('close-search-port');"
                x-show="open">
                <div class="absolute inset-0">
                    <div aria-hidden="true" class="absolute inset-0 bg-gray-500 bg-opacity-75 transition-opacity"
                         x-on:click="$dispatch('close-search-date')" x-transition:enter="ease-in-out duration-500"
                         x-transition:enter-end="opacity-100" x-transition:enter-start="opacity-0"
                         x-transition:leave="ease-in-out duration-500" x-transition:leave-end="opacity-0"
                         x-transition:leave-start="opacity-100"></div>
                    <section aria-labelledby="slide-over-heading" class="absolute inset-y-0 right-0 max-w-full flex">
                        <div class="w-screen"
                             x-description="Slide-over panel, show/hide based on slide-over state." x-show="open"
                             x-transition:enter="transform transition ease-in-out duration-500 sm:duration-700"
                             x-transition:enter-end="translate-x-0" x-transition:enter-start="translate-x-full"
                             x-transition:leave="transform transition ease-in-out duration-500 sm:duration-700"
                             x-transition:leave-end="translate-x-full" x-transition:leave-start="translate-x-0">
                            <div class="text-base font-bold-500 grid grid-cols-4">
                                <div class="pl-8"></div>
                                <div class="pl-8 hidden md:block">
                                    <div class="h-0 w-0 border-x-10 border-x-transparent border-b-[12px] border-white"></div>
                                </div>
                                <div class="pl-8"></div>
                                <div class="pl-8"></div>
                            </div>
                            <div
                                class="sc-panel h-full md:h-auto flex flex-col py-6 bg-white shadow-2xl overflow-auto content-start px-8 relative">
                                <div class="relative w-full">
                                    <div class="ml-3 h-7 absolute right-0 top-0 font-bold">
                                        <button
                                            class="bg-white rounded-md text-black-400 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                                            x-on:click="open = false; $dispatch('open-search-main');">
                                            <span class="sr-only">Close panel</span>
                                            <svg aria-hidden="true" class="h-6 w-6" fill="none"
                                                 stroke="currentColor" viewBox="0 0 24 24"
                                                 xmlns="http://www.w3.org/2000/svg">
                                                <path d="M6 18L18 6M6 6l12 12" stroke-linecap="round"
                                                      stroke-linejoin="round"
                                                      stroke-width="2"></path>
                                            </svg>
                                        </button>
                                    </div>
                                    <div class="md:hidden mt-4 mb-3 font-bold text-xl">
                                        {{ $t('Your_departure_dates', lang) }} :
                                    </div>
                                    <div class="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
                                        <div v-for="year in getFourNextYearIncludeCurrent" class="mt-0 border-r border-gray-300">
                                            <div class="text-sm p-1 font-semibold md:mb-4 md:text-left md:bg-white bg-gray-100">
                                              <p class="text-center text-xl text-primary">
                                                {{ year }}
                                              </p>
                                            </div>
                                            <div class="grid grid-cols-4 gap-4 md:gap-1 mr-5 md:mb-0 mb-5">
                                                <div v-for="month in moment.monthsShort()" class="text-center mr-1" :class="selectedDate.find(element => element === year + '-' + moment().month(month).format('MM')) ? '!bg-sc-orange' : 'bg-primary'">
                                                    <input v-if="!isUnavailable(year + '-' + moment().month(month).format('MM'))"
                                                           :id="year + '-' + moment().month(month).format('MM')"
                                                           v-model="selectedDate"
                                                           v-on:change="updateSearch"
                                                           :value="year + '-' + moment().month(month).format('MM')"
                                                           class="hidden"
                                                           type="checkbox"/>
                                                    <label
                                                        :class="isUnavailable(year + '-' + moment().month(month).format('MM')) ? 'line-through cursor-not-allowed !text-gray-400 bg-white' : 'cursor-pointer text-white hover:bg-sc-orange'"
                                                        :for="year + '-' + moment().month(month).format('MM')"
                                                        class="block w-full text-lg">
                                                        {{ month }}
                                                    </label>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div class="mt-8 mr-3 sticky right-2 bottom-2 w-full md:w-auto flex justify-end">
                                        <button class="bg-sc-orange text-white pr-4 pl-2 py-2 md:pl-2 md:pr-4 w-full md:w-auto font-bold" x-on:click="$dispatch('close-search-date'); $dispatch('open-search-main')">
                                            <svg class="bi bi-check w-6 h-6 inline" fill="currentColor" height="16" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg">
                                                <path d="M10.97 4.97a.75.75 0 0 1 1.07 1.05l-3.99 4.99a.75.75 0 0 1-1.08.02L4.324 8.384a.75.75 0 1 1 1.06-1.06l2.094 2.093 3.473-4.425a.267.267 0 0 1 .02-.022z"></path>
                                            </svg>
                                            {{ $t('Confirm', lang) }}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
                </div>
            </div>
        </div>

        <!-- popup des ports desktop/mobile -->
        <div class="bg-gray-100 text-darker-blue overflow-y-hidden">
            <div
                class="fixed md:absolute z-30 inset-0 md:inset-x-0 md:w-auto md:container md:w-full md:mx-auto md:mt-6"
                x-data="{ open: false }" x-init="
                $watch('open', value => {
                  if (value === true) { }
                  else { document.body.classList.remove('overflow-hidden') }
                });" x-on:close-search-port.window="open = false"
                x-on:keydown.window.escape="open = false"
                x-on:open-search-port.window="open = true; $dispatch('close-search-company'); $dispatch('close-search-destination');$dispatch('close-search-date');"
                x-show="open">
                <div class="absolute inset-0">
                    <div aria-hidden="true" class="absolute inset-0 bg-gray-500 bg-opacity-75 transition-opacity"
                         x-on:click="$dispatch('close-search-port')" x-transition:enter="ease-in-out duration-500"
                         x-transition:enter-end="opacity-100" x-transition:enter-start="opacity-0"
                         x-transition:leave="ease-in-out duration-500" x-transition:leave-end="opacity-0"
                         x-transition:leave-start="opacity-100"></div>
                    <section aria-labelledby="slide-over-heading" class="absolute inset-y-0 right-0 max-w-full flex">
                        <div class="w-screen"
                             x-description="Slide-over panel, show/hide based on slide-over state." x-show="open"
                             x-transition:enter="transform transition ease-in-out duration-500 sm:duration-700"
                             x-transition:enter-end="translate-x-0" x-transition:enter-start="translate-x-full"
                             x-transition:leave="transform transition ease-in-out duration-500 sm:duration-700"
                             x-transition:leave-end="translate-x-full" x-transition:leave-start="translate-x-0">
                            <div class="text-base font-bold-500 grid grid-cols-4">
                                <div class="pl-8"></div>
                                <div class="pl-8"></div>
                                <div class="pl-8 hidden md:block">
                                    <div class="h-0 w-0 border-x-10 border-x-transparent border-b-[12px] border-white"></div>
                                </div>
                                <div class="pl-8"></div>
                            </div>
                            <div
                                class="sc-panel h-full md:h-auto flex flex-col py-6 bg-white shadow-2xl overflow-auto content-start px-8 relative">
                                <div class="relative w-full md:overflow-y-scroll md:max-h-[21rem]">
                                    <div class="ml-3 h-7 absolute right-0 top-0">
                                        <button
                                            class="bg-white rounded-md text-black-400 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                                            x-on:click="open = false; $dispatch('open-search-main')">
                                            <span class="sr-only">Close panel</span>
                                            <svg aria-hidden="true" class="h-6 w-6" fill="none"
                                                 stroke="currentColor" viewBox="0 0 24 24"
                                                 xmlns="http://www.w3.org/2000/svg">
                                                <path d="M6 18L18 6M6 6l12 12" stroke-linecap="round"
                                                      stroke-linejoin="round"
                                                      stroke-width="2"></path>
                                            </svg>
                                        </button>
                                    </div>
                                    <div class="md:hidden mt-4 mb-3 font-bold text-xl">
                                        {{ $t('Departure_ports', lang) }} :
                                    </div>
                                    <div class="space-y-8">

                                        <!-- Rechercher un port -->
                                        <div class="md:w-11/12 w-full flex items-center">
                                            <svg class="absolute pl-1 h-5 w-5 mr-1 inline pointer-events-none"
                                                 fill="currentColor" height="24" viewBox="0 0 20 20"
                                                 width="24" xmlns="http://www.w3.org/2000/svg">
                                                <path clip-rule="evenodd"
                                                      d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z"
                                                      fill-rule="evenodd"></path>
                                            </svg>
                                            <input
                                                id="search"
                                                v-model="searchPorts"
                                                v-on:input="searchPortsInList"
                                                class="pl-6 mb-0.5 w-full border border-gray-300 rounded"
                                                :placeholder="$t('Search_port', lang)"
                                                type="text"
                                            >
                                            <div @click="resetSearchInput" class="align-right px-1 h-fit cursor-pointer sc-clearInput-icon">x</div>
                                        </div>

                                        <div v-if="searchPorts.length">
                                            <div class="grid grid-cols-2 md:grid-cols-5 gap-4">
                                                <div v-for="port in filteredPorts">
                                                    <div class="h-full" v-if="port['name_' + this.lang] && port['name_' + this.lang] !== ''">
                                                        <div
                                                            class="flex space-x-2 h-full items-center justify-content-center">
                                                            <input :id="port.code" v-model="selectedPort"
                                                                   v-on:change="updateSearch"
                                                                   :value="port.code"
                                                                   class="w-4 h-4 rounded-full cursor-pointer"
                                                                   type="checkbox"/>
                                                            <label :for="port.code"
                                                                   class="cursor-pointer">{{ port["name_" + this.lang] ?? port["name_fr"] }}</label>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div v-else>
                                            <div>
                                                <div class="font-bold mb-4 text-sc-orange" v-if="getCountTopPort() > 0">
                                                    {{ $t('all_top_ports', lang) }}
                                                </div>
                                                <div class="grid grid-cols-2 md:grid-cols-5 gap-4">
                                                    <div v-for="port in getTopPorts()">
                                                        <div class="h-full">
                                                            <div
                                                                class="flex space-x-2 h-full items-center justify-content-center">
                                                                <input :id="port.code" v-model="selectedPort"
                                                                       v-on:change="updateSearch"
                                                                       :value="port.code"
                                                                       class="w-4 h-4 rounded-full cursor-pointer"
                                                                       type="checkbox"/>
                                                                <label :for="port.code">{{ port["name_" + this.lang] }}</label>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div v-if="searchPorts.length === 0">
                                              <h3 class="mb-5 font-bold text-sc-orange" v-if="getCountTopPort() === 0">{{ $t('All_the_departure_ports', lang) }}</h3>
                                              <h3 class="mb-5 font-bold text-sc-orange" v-else>{{ $t('Other_departure_ports', lang) }}</h3>
                                              <div class="grid grid-cols-2 md:grid-cols-5 gap-4">
                                                  <div v-for="port in getPortsWithoutTop()">
                                                      <div class="h-full">
                                                          <div
                                                              class="flex space-x-2 h-full items-center justify-content-center">
                                                              <input :id="port.code" v-model="selectedPort"
                                                                     v-on:change="updateSearch"
                                                                     :value="port.code"
                                                                     class="w-4 h-4 rounded-full cursor-pointer"
                                                                     type="checkbox"/>
                                                              <label :for="port.code"
                                                                     class="cursor-pointer">{{ port["name_" + this.lang] }}</label>
                                                          </div>
                                                      </div>
                                                  </div>
                                              </div>
                                        </div>
                                    </div>
                                    <div class="mt-8 mr-3 sticky right-2 bottom-2 w-full md:w-auto flex justify-end">
                                        <button class="bg-sc-orange text-white pr-4 pl-2 py-2 md:pl-2 md:pr-4 w-full md:w-auto font-bold" x-on:click="$dispatch('close-search-port'); $dispatch('open-search-main')">
                                            <svg class="bi bi-check w-6 h-6 inline" fill="currentColor" height="16" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg">
                                                <path d="M10.97 4.97a.75.75 0 0 1 1.07 1.05l-3.99 4.99a.75.75 0 0 1-1.08.02L4.324 8.384a.75.75 0 1 1 1.06-1.06l2.094 2.093 3.473-4.425a.267.267 0 0 1 .02-.022z"></path>
                                            </svg>
                                            {{ $t('Confirm', lang) }}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
                </div>
            </div>
        </div>

        <!-- popup des compagnies desktop/mobile -->
        <div class="bg-gray-100 text-darker-blue overflow-y-hidden">
            <div
                class="fixed md:absolute z-30 inset-0 md:inset-x-0 md:w-auto md:container md:w-full md:mx-auto md:mt-6"
                x-data="{ open: false }" x-init="
                $watch('open', value => {
                  if (value === true) { }
                  else { document.body.classList.remove('overflow-hidden') }
                });" x-on:close-search-company.window="open = false"
                x-on:keydown.window.escape="open = false"
                x-on:open-search-company.window="open = true; $dispatch('close-search-destination'); $dispatch('close-search-date');$dispatch('close-search-port');"
                x-show="open">
                <div class="absolute inset-0">
                    <div aria-hidden="true" class="absolute inset-0 bg-gray-500 bg-opacity-75 transition-opacity"
                         x-on:click="$dispatch('close-search-company')" x-transition:enter="ease-in-out duration-500"
                         x-transition:enter-end="opacity-100" x-transition:enter-start="opacity-0"
                         x-transition:leave="ease-in-out duration-500" x-transition:leave-end="opacity-0"
                         x-transition:leave-start="opacity-100"></div>
                    <section aria-labelledby="slide-over-heading" class="absolute inset-y-0 right-0 max-w-full flex">
                        <div class="w-screen"
                             x-description="Slide-over panel, show/hide based on slide-over state." x-show="open"
                             x-transition:enter="transform transition ease-in-out duration-500 sm:duration-700"
                             x-transition:enter-end="translate-x-0" x-transition:enter-start="translate-x-full"
                             x-transition:leave="transform transition ease-in-out duration-500 sm:duration-700"
                             x-transition:leave-end="translate-x-full" x-transition:leave-start="translate-x-0">
                            <div class="text-base font-bold-500 grid grid-cols-4">
                                <div class="pl-8"></div>
                                <div class="pl-8"></div>
                                <div class="pl-8 hidden md:block">
                                  <div class="h-0 w-0 border-x-10 border-x-transparent border-b-[12px] border-white float-right"></div>
                                </div>
                                <div class="pl-8"></div>
                            </div>
                            <div
                                class="sc-panel h-full md:h-auto flex flex-col py-6 bg-white shadow-2xl overflow-auto content-start px-8 relative">
                                <div class="relative w-full">
                                    <div class="ml-3 h-7 absolute right-0 top-0">
                                        <button
                                            class="bg-white rounded-md text-black-400 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                                            x-on:click="open = false;$dispatch('open-search-main');">
                                            <span class="sr-only">Close panel</span>
                                            <svg aria-hidden="true" class="h-6 w-6" fill="none"
                                                 stroke="currentColor" viewBox="0 0 24 24"
                                                 xmlns="http://www.w3.org/2000/svg">
                                                <path d="M6 18L18 6M6 6l12 12" stroke-linecap="round"
                                                      stroke-linejoin="round"
                                                      stroke-width="2"></path>
                                            </svg>
                                        </button>
                                    </div>
                                    <div class="space-y-8">
                                        <div class="mt-8 grid grid-cols-2 lg:grid-cols-6 md:grid-cols-4 gap-4">
                                            <div v-for="company in myCompanies">
                                                <div class="h-full w-full relative overflow-hidden">
                                                      <div
                                                          :class="{
                                                            'sc-borderOrange': (this.selectedCompany.length > 0 && this.selectedCompany.includes(company.code)),
                                                            'border-transparent': !(this.selectedCompany.length > 0 && this.selectedCompany.includes(company.code))
                                                          }"
                                                          class="border-[4px] p-2 cursor-pointer w-full h-full border">
                                                          <img :alt="company['name_' + this.lang]"
                                                               :src="'https://www.starcroisieres.com/img/admin/companies/' + company.img"
                                                               class="w-full h-auto"
                                                               onerror="if (this.src != '/img/default/image-non-disponible.webp') this.src='/img/default/image-non-disponible.webp'; this.alt='Image non disponible'"
                                                          />
                                                        <div class="absolute top-0 left-0 bg-sc-orange p-1 text-white" :class="{'hidden': !this.selectedCompany.includes(company.code)}">
                                                          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6">
                                                            <path stroke-linecap="round" stroke-linejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                                                          </svg>
                                                        </div>
                                                      </div>
                                                      <div class="h-24 absolute bottom-0 left-0 right-0 text-white font-bold bg-black bg-opacity-0">
                                                          <input :id="company.code ?? company.company_code"
                                                                 v-model="selectedCompany"
                                                                 v-on:change="updateSearch"
                                                                 :value="company.code ?? company.company_code"
                                                                 class="sc-destinationCheckbox"
                                                                 type="checkbox"/>
                                                          <label :for="company.code ?? company.company_code" class="h-full pt-5 w-full cursor-pointer absolute text-center">
                                                          </label>
                                                      </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="mt-8 mr-3 sticky right-2 bottom-2 w-full md:w-auto flex justify-end">
                                        <button class="bg-sc-orange text-white pr-4 pl-2 py-2 md:pl-2 md:pr-4 w-full md:w-auto font-bold" x-on:click="$dispatch('close-search-company'); $dispatch('open-search-main')">
                                            <svg class="bi bi-check w-6 h-6 inline" fill="currentColor" height="16" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg">
                                                <path d="M10.97 4.97a.75.75 0 0 1 1.07 1.05l-3.99 4.99a.75.75 0 0 1-1.08.02L4.324 8.384a.75.75 0 1 1 1.06-1.06l2.094 2.093 3.473-4.425a.267.267 0 0 1 .02-.022z"></path>
                                            </svg>
                                            {{ $t('Confirm', lang) }}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
                </div>
            </div>
        </div>
    </div>

</template>

<script>
import moment from "moment";

export default {
  emits: [],
  computed: {
    moment() {
      if (this.lang === 'es') {
        moment.updateLocale('es', {
          months: 'enero_febrero_marzo_abril_mayo_junio_julio_agosto_septiembre_octubre_noviembre_diciembre'.split('_'),
          monthsShort: 'ene_feb_mar_abr_may_jun_jul_ago_sep_oct_nov_dic'.split('_'),
          monthsParseExact: true,
          weekdays: 'domingo_lunes_martes_miércoles_jueves_viernes_sábado'.split('_'),
          weekdaysShort: 'dom._lun._mar._mié._jue._vie._sáb.'.split('_'),
          weekdaysMin: 'Do_Lu_Ma_Mi_Ju_Vi_Sá'.split('_'),
          weekdaysParseExact: true,
          longDateFormat: {
            LT: 'HH:mm',
            LTS: 'HH:mm:ss',
            L: 'DD/MM/YYYY',
            LL: 'D [de] MMMM [de] YYYY',
            LLL: 'D [de] MMMM [de] YYYY HH:mm',
            LLLL: 'dddd D [de] MMMM [de] YYYY HH:mm'
          },
          calendar: {
            sameDay: '[Hoy a las] LT',
            nextDay: '[Mañana a las] LT',
            nextWeek: 'dddd [a las] LT',
            lastDay: '[Ayer a las] LT',
            lastWeek: 'dddd [pasado a las] LT',
            sameElse: 'L'
          },
          relativeTime: {
            future: 'en %s',
            past: 'hace %s',
            s: 'unos segundos',
            m: 'un minuto',
            mm: '%d minutos',
            h: 'una hora',
            hh: '%d horas',
            d: 'un día',
            dd: '%d días',
            M: 'un mes',
            MM: '%d meses',
            y: 'un año',
            yy: '%d años'
          },
          dayOfMonthOrdinalParse: /\d{1,2}(º|ª)/,
          ordinal: function (number) {
            return number + (number === 1 ? 'º' : 'ª');
          },
          meridiemParse: /AM|PM/,
          isPM: function (input) {
            return input === 'PM';
          },
          meridiem: function (hours, minutes, isLower) {
            return hours < 12 ? 'AM' : 'PM';
          },
          week: {
            dow: 1, // Monday is the first day of the week.
            doy: 4  // Used to determine first week of the year.
          }
        });
      } else if (this.lang === 'en') {
        moment.updateLocale('en', {
          months: 'January_February_March_April_May_June_July_August_September_October_November_December'.split('_'),
          monthsShort: 'Jan_Feb_Mar_Apr_May_Jun_Jul_Aug_Sep_Oct_Nov_Dec'.split('_'),
          monthsParseExact: true,
          weekdays: 'Sunday_Monday_Tuesday_Wednesday_Thursday_Friday_Saturday'.split('_'),
          weekdaysShort: 'Sun_Mon_Tue_Wed_Thu_Fri_Sat'.split('_'),
          weekdaysMin: 'Su_Mo_Tu_We_Th_Fr_Sa'.split('_'),
          weekdaysParseExact: true,
          longDateFormat: {
            LT: 'HH:mm',
            LTS: 'HH:mm:ss',
            L: 'DD/MM/YYYY',
            LL: 'D [de] MMMM [de] YYYY',
            LLL: 'D [de] MMMM [de] YYYY HH:mm',
            LLLL: 'dddd D [de] MMMM [de] YYYY HH:mm'
          },
          calendar: {
            sameDay: '[Hoy a las] LT',
            nextDay: '[Mañana a las] LT',
            nextWeek: 'dddd [a las] LT',
            lastDay: '[Ayer a las] LT',
            lastWeek: 'dddd [pasado a las] LT',
            sameElse: 'L'
          },
          relativeTime: {
            future: 'en %s',
            past: 'hace %s',
            s: 'unos segundos',
            m: 'un minuto',
            mm: '%d minutos',
            h: 'una hora',
            hh: '%d horas',
            d: 'un día',
            dd: '%d días',
            M: 'un mes',
            MM: '%d meses',
            y: 'un año',
            yy: '%d años'
          },
          dayOfMonthOrdinalParse: /\d{1,2}(º|ª)/,
          ordinal: function (number) {
            return number + (number === 1 ? 'º' : 'ª');
          },
          meridiemParse: /AM|PM/,
          isPM: function (input) {
            return input === 'PM';
          },
          meridiem: function (hours, minutes, isLower) {
            return hours < 12 ? 'AM' : 'PM';
          },
          week: {
            dow: 1, // Monday is the first day of the week.
            doy: 4  // Used to determine first week of the year.
          }
        });
      } else if (this.lang === 'en') {
        moment.updateLocale('it', {
          months: 'gennaio_febbraio_marzo_aprile_maggio_giugno_luglio_agosto_settembre_ottobre_novembre_dicembre'.split('_'),
          monthsShort: 'gen_feb_mar_apr_mag_giu_lug_ago_set_ott_nov_dic'.split('_'),
          monthsParseExact: true,
          weekdays: 'domenica_lunedì_martedì_mercoledì_giovedì_venerdì_sabato'.split('_'),
          weekdaysShort: 'dom_lun_mar_mer_gio_ven_sab'.split('_'),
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
            sameDay: '[Oggi alle] LT',
            nextDay: '[Domani alle] LT',
            nextWeek: 'dddd [alle] LT',
            lastDay: '[Ieri alle] LT',
            lastWeek: 'dddd [scorso alle] LT',
            sameElse: 'L'
          },
          relativeTime: {
            future: 'tra %s',
            past: '%s fa',
            s: 'alcuni secondi',
            m: 'un minuto',
            mm: '%d minuti',
            h: 'un' + 'ora',
            hh: '%d ore',
            d: 'un giorno',
            dd: '%d giorni',
            M: 'un mese',
            MM: '%d mesi',
            y: 'un anno',
            yy: '%d anni'
          },
          dayOfMonthOrdinalParse: /\d{1,2}º/,
          ordinal: '%dº',
          meridiemParse: /AM|PM/,
          isPM: function (input) {
            return input === 'PM';
          },
          meridiem: function (hours, minutes, isLower) {
            return hours < 12 ? 'AM' : 'PM';
          },
          week: {
            dow: 1, // Monday is the first day of the week.
            doy: 4  // Used to determine first week of the year.
          }
        });
      } else {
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
          meridiem: function (hours, minutes, isLower) {
            return hours < 12 ? 'PD' : 'MD';
          },
          week: {
            dow: 1, // Monday is the first day of the week.
            doy: 4  // Used to determine first week of the year.
          }
        });
      }

      return moment;
    },
    getFourNextYearIncludeCurrent() {
      let currentYear = moment().year();
      let years = [];
      for (let i = 0; currentYear + i < currentYear + 4; i++) {
        years.push(currentYear + i);
      }
      return years;
    }
  },
  mounted() {
    this.updateSearch();
  },
  props: {
    hostname: String,
    date: Array,
    searchUrl: String,
    lang: String
  },
  data() {
    if (!this.lang) {
      this.lang = "fr";
    }

    var selectedDestination = [];
    var selectedDate = [];
    var selectedPort = [];
    var selectedCompany = [];
    var queryString = window.location.search;
    queryString = queryString.replace(/\[[0-9]*\]/g, '');
    const urlParams = new URLSearchParams(queryString);

    if (this.companiestoselect) {
      for (var i = 0; i < this.companiestoselect.length; i++) {
        selectedCompany.push(this.companiestoselect[i]);
      }
    } else {
      if (urlParams.has('company')) {
        var paramCompany = urlParams.getAll('company');
        for (var i = 0; i < paramCompany.length; i++) {
          selectedCompany.push(paramCompany[i]);
        }
      }
    }

    if (this.destinationstoselect && this.destinationstoselect.length > 0) {
      selectedDestination = this.destinationstoselect[0].split(',')
    } else {
      if (urlParams.has('destination')) {
        var paramDestination = urlParams.getAll('destination');
        for (var i = 0; i < paramDestination.length; i++) {
          selectedDestination.push(paramDestination[i]);
        }
      }
    }

    if (this.portstoselect && this.portstoselect.length > 0) {
      selectedPort.push(this.portstoselect);
    } else {
      if (urlParams.has('port')) {
        var paramPort = urlParams.getAll('port');
        for (var i = 0; i < paramPort.length; i++) {
          selectedPort.push(paramPort[i]);
        }
      }
    }

    if (this.datestoselect && this.datestoselect.length > 0) {
      selectedDate = this.datestoselect;
    } else {
      if (urlParams.has('date')) {
        var paramDate = urlParams.getAll('date');
        for (var i = 0; i < paramDate.length; i++) {
          selectedDate.push(paramDate[i]);
        }
      }
    }

    return {
      selectedDestination: selectedDestination,
      selectedDate: selectedDate,
      selectedPort: selectedPort,
      selectedCompany: selectedCompany,
      myShips: this.ships,
      availableDate: this.date,
      display: true,
      myPorts: [],
      filteredPorts: [],
      searchPorts: '',
      myCompanies: [],
      myDestination: [],
      lang: this.lang,
      searchUrl: this.hostname,
      loading: false,
      form: {
        destination: "",
      }
    }
  },
  methods: {
    isUnavailable(date) {
        let isUnavailable = false;
        isUnavailable = moment(date, 'Y-MM').isBefore(moment(), 'month');
        if (!isUnavailable && this.availableDate) {
          isUnavailable = !this.availableDate.includes(date);
        }

        return isUnavailable;
    },
    getTopPorts() {
      let filteredPorts = this.myPorts;
      filteredPorts = filteredPorts.filter(port => {
        return port.top === 1;
      });
      return filteredPorts;
    },
    getPortsWithoutTop() {
      let filteredPorts = this.myPorts;
      filteredPorts = filteredPorts.filter(port => {
        return port.top === 0;
      });
      return filteredPorts;
    },
      getCountTopPort() {
        return this.myPorts.filter(port => port.top === 1).length;
      },
    getSelectedDestination() {
      let firstDestination = this.selectedDestination[0];
      let destinations = this.myDestination;
      if (firstDestination) {
        const selectedDestination = destinations.find(destination => destination.code === firstDestination);
        if (selectedDestination) {
          return selectedDestination["title_" + this.lang] ?? selectedDestination.title_fr;
        }
      }
      return "";
    },
    getSelectedDate() {
      return moment(this.selectedDate[0], 'Y-MM').format('MMM Y');
    },
    getSelectedPort() {
      let firstPort = this.selectedPort[0];
      let ports = this.myPorts;
      if (firstPort) {
        const selectedPort = ports.find(port => port.code === firstPort);
        if (selectedPort) {
          return selectedPort['name_' + this.lang] ?? selectedPort.name_fr;
        }
      }
      return "";
    },
    getSelectedCompany() {
      let firstCompany = this.selectedCompany[0];
      let companies = this.myCompanies;
      if (firstCompany) {
        const selectedCompany = companies.find(company => company.code === firstCompany);
        return selectedCompany ? selectedCompany.code : 'Compagnie inexistante';
      }
    },
    toggleDestinationCheck(destination) {
      if (this.selectedDestination.includes(destination)) {
        this.selectedDestination = this.selectedDestination.filter(selectedDestination => selectedDestination !== destination);
      } else {
        this.selectedDestination.push(destination);
      }
      this.updateSearch();
    },
    search() {
      let parameters = "";
      if (!isEmpty(this.selectedDestination)) {
        for (let i = 0; i < this.selectedDestination.length; i++) {
          for (let j = 0; j < this.myDestination.length; j++) {
            if (this.myDestination[j].code === this.selectedDestination[i]) {
              for (let k = 0; k < this.myDestination[j].codes.length; k++) {
                parameters += `destination[]=${this.myDestination[j].codes[k]}&`;
              }
            }
          }
        }
      }

      if (!isEmpty(this.selectedDate)) {
        for (let i = 0; i < this.selectedDate.length; i++) {
          parameters += `date[]=${ this.selectedDate[i] }&`;
        }
      }

      if (!isEmpty(this.selectedPort)) {
        for (let i = 0; i < this.selectedPort.length; i++) {
          parameters += `port[]=${ this.selectedPort[i] }&`;
        }
      }

      if (!isEmpty(this.selectedCompany)) {
        for (let i = 0; i < this.selectedCompany.length; i++) {
          parameters += `company[]=${ this.selectedCompany[i] }&`;
        }
      }

      if (isEmpty(parameters)) {
        window.location.href = this.searchUrl;
      } else {
        window.location.href = `${ this.searchUrl }?${ parameters.slice(0, -1) }`;
      }
    },
    searchPortsInList() {
      let normalizedSearch = this.searchPorts.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
      this.filteredPorts = this.myPorts.filter(port => {
        let name = port['name_' + this.lang].normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim()
        return name.includes(normalizedSearch);
      });
    },
    destinationsToMainDestinations(destinations) {
      let mainDestination = [
        { code: "A", codes: ["AA", "AB", "AE"], title_fr: "Méditerannée", img_url_fr: "croisieres-mediterranee.webp", title_en: "Mediterranean", img_url_en: "cruise-mediterranean.webp", title_es: "Mediterráneo", img_url_es: "cruceros-mediterraneo.webp", title_it: "Mediterraneo", img_url_it: "crociere-mediterraneo.webp" },
        { code: "B", codes: ["BA", "BB", "BC", "BE"], title_fr: "Europe du nord", img_url_fr: "croisieres-europe-du-nord.webp", title_en: "North Europe", img_url_en: "cruise-north-europe.webp", title_es: "Europa del Norte", img_url_es: "cruceros-norte-de-europa.webp", title_it: "Europa del Nord", img_url_it: "crociere-europa-del-nord.webp" },
        { code: "C", codes: ["CA", "CB", "CC", "CE", "CD"], title_fr: "Caraïbes", img_url_fr: "croisieres-caraibes.webp", title_en: "Caribbean", img_url_en: "cruise-caribbean.webp", title_es: "Caribe", img_url_es: "cruceros-caribe.webp", title_it: "Caraibico", img_url_it: "crociere-caraibico.webp" },
        { code: "D", codes: ["DA"], title_fr: "Amérique du Sud", img_url_fr: "croisieres-amerique-du-sud.webp", title_en: "South America", img_url_en: "cruise-south-america.webp", title_es: "América del Sur", img_url_es: "cruceros-america-del-sur.webp", title_it: "America del Sud", img_url_it: "crociere-america-del-sud.webp" },
        { code: "E", codes: ["EB"], title_fr: "Amérique du Nord", img_url_fr: "croisieres-amerique-du-nord.webp", title_en: "North America", img_url_en: "cruise-north-america.webp", title_es: "América del Norte", img_url_es: "cruceros-america-del-norte.webp", title_it: "America del Nord", img_url_it: "crociere-america-del-nord.webp" },
        { code: "F", codes: ["FA", "FB"], title_fr: "Moyen-Orient", img_url_fr: "croisieres-moyen-orient.webp", title_en: "Middle East", img_url_en: "cruise-middle-east.webp", title_es: "Emiratos - Medio Oriente", img_url_es: "cruceros-medio-oriente.webp", title_it: "Medio Oriente", img_url_it: "crociere-medio-oriente.webp" },
        { code: "H", codes: ["HA"], title_fr: "Asie - Extrême Orient", img_url_fr: "croisieres-asie.webp", title_en: "Asia - Far East", img_url_en: "cruise-asia.webp", title_es: "Asia y Extremo Oriente", img_url_es: "cruceros-asia.webp", title_it: "Asia ed Estremo Oriente", img_url_it: "crociere-asia.webp" },
        { code: "L", codes: ["LA"], title_fr: "Transatlantique", img_url_fr: "croisieres-transatlantique.webp", title_en: "Transatlantic", img_url_en: "cruise-transatlantic.webp", title_es: "Trasatlánticos", img_url_es: "cruceros-trasatlanticos.webp", title_it: "Transatlantico", img_url_it: "crociere-transatlantico.webp" },
        { code: "K", codes: ["KB"], title_fr: "Régions Polaires Sud", img_url_fr: "croisieres-regions-polaires-sud.webp", title_en: "Polar regions - South", img_url_en: "cruise-polar-region-south.webp", title_es: "Antartida Polo Sur", img_url_es: "cruceros-antartida-polo-sur.webp", title_it: "Regioni Polari Sud", img_url_it: "crociere-regioni-polari-sud.webp" },
        { code: "G", codes: ["GB", "GC"], title_fr: "Océan Indien - Afrique", img_url_fr: "croisieres-ocean-indien.webp", title_en: "Indian Ocean - Africa", img_url_en: "cruise-indian-ocean.webp", title_es: "Océano Índico - África", img_url_es: "cruceros-oceano-indico.webp", title_it: "Oceano Indiano - Africa", img_url_it: "crociere-oceano-indiano.webp" },
        { code: "I", codes: ["IA", "IB"], title_fr: "Pacifique et Polynésie", img_url_fr: "croisieres-pacifique-polynesie.webp", title_en: "Pacific & Polynesia", img_url_en: "cruise-pacific-polynesia.webp", title_es: "Pacifico y Polinesia", img_url_es: "cruceros-pacifico-polinesia.webp", title_it: "Pacifico e Polinesia", img_url_it: "crociere-pacifico-polinesia.webp" },
        { code: "J", codes: ["JA"], title_fr: "Australie", img_url_fr: "croisieres-australie-nouvelle-zelande.webp", title_en: "Australia", img_url_en: "cruise-australia-new-zeland.webp", title_es: "Australia", img_url_es: "cruceros-australia-nueva-zelanda.webp", title_it: "Australia", img_url_it: "crociere-australia-nuova-zelanda.webp" },
        { code: "D", codes: ["DC"], title_fr: "Îles Galapagos", img_url_fr: "croisieres-galapagos.webp", title_en: "Galapagos Islands", img_url_en: "cruise-galapagos.webp", title_es: "Islas Galapagos", img_url_es: "cruceros-galapagos.webp", title_it: "Isolas Galapagos", img_url_it: "crociere-galapagos.webp" },
        { code: "N", codes: ["NA"], title_fr: "Tour du monde", img_url_fr: "croisieres-tour-du-monde.webp", title_en: "World Tour", img_url_en: "cruise-world-tour.webp", title_es: "Vuelta al mundo", img_url_es: "cruceros-vuelta-al-mundo.webp", title_it: "Tour mondiale", img_url_it: "crociere-tour-mondiale.webp" },
      ];
      let destinationList = [];
      for (let j = 0; j < mainDestination.length; j++) {
        for (let i = 0; i < destinations.length; i++) {
          if (mainDestination[j].codes.includes(destinations[i].code) && !destinationList.includes(mainDestination[j])) {
            destinationList.push(mainDestination[j]);
          }
        }
      }
      return destinationList;
    },
    resetFilters() {
      this.selectedDestination = [];
      this.selectedDate = [];
      this.selectedPort = [];
      this.selectedCompany = [];
      this.updateSearch();
    },
    resetSearchInput() {
      this.searchPorts = '';
    },
    updateSearch() {
      this.loading = true;
      let parameters = {};
      if (!isEmpty(this.selectedDestination)) {
        parameters.destinations = ""
        for (let i = 0; i < this.selectedDestination.length; i++) {
          for (let j = 0; j < this.myDestination.length; j++) {
            if (this.myDestination[j].code === this.selectedDestination[i]) {
              for (let k = 0; k < this.myDestination[j].codes.length; k++) {
                parameters.destinations += this.myDestination[j].codes[k] + ","
              }
            }
          }
        }
        parameters.destinations = parameters.destinations.slice(0, -1)
      }
      if (!isEmpty(this.selectedDate)) {
        parameters.dates = this.selectedDate.join()
      }
      if (!isEmpty(this.selectedPort)) {
        parameters.ports = this.selectedPort.join()
      }
      if (!isEmpty(this.selectedCompany)) {
        parameters.companies = this.selectedCompany.join()
      }

      axios('/api/search-engine', {
        params: parameters
      }).then((res) => {
        //this.myPorts = res.data.ports;
        // sort ports by name
        this.myPorts = res.data.ports.sort((a, b) => {
          if (a['name_' + this.lang] < b['name_' + this.lang]) {
            return -1;
          }
            return 1;
        });
        this.myCompanies = res.data.company;
        this.availableDate = res.data.departures;
        this.myDestination = this.destinationsToMainDestinations(res.data.destination);
      }).finally(() => {
        this.loading = false;
        this.animateDiv(document.getElementById('searchButton'))
        this.animateDiv(document.getElementById('searchBtn'))
      });
    },
    animateDiv (x) {
        x.style.transitionDuration = `700ms`;
        x.style.transitionTimingFunction = "cubic-bezier(0.4, 0, 0.2, 1)";
        x.style.transform = `scale(1.20,1.20)`;
        x.classList.add('shadow-2xl');
        setTimeout(() => {
            x.style.transform = `scale(1,1)`;
            x.classList.remove('shadow-2xl');
        }, 800);
    }
  }
}

</script>

<style scoped></style>

