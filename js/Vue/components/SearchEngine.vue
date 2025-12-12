<template xmlns:x-on="http://www.w3.org/1999/xhtml" xmlns:x-transition="http://www.w3.org/1999/xhtml">
    <div id="engine" class="text-darker-blue sticky top-0 z-10 bg-white py-4 base" ref="headRef">
        <div class="grid grid-cols-5 gap-x-2">
            <div class="col-span-5 lg:col-span-4 flex flex-wrap gap-2">
                <div class="hidden lg:inline-block relative">
                    <div v-if="this.loading" class="absolute w-full h-full bg-black bg-opacity-10 flex items-center justify-center align-middle">
                        <div class="w-8 h-8 mx-auto py-auto" role="status">
                            <svg aria-hidden="true" class="inline w-full h-full text-sc-orange animate-spin fill-white" viewBox="0 0 100 101" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z" fill="white"></path>
                                <path d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z" fill="#fbc756"></path>
                            </svg>
                            <span class="sr-only">Loading...</span>
                        </div>
                    </div>
                    <div v-if="this.selectedDestination.length > 0"
                         class="bg-sc-orange text-white font-bold-500 border-sc-orange border-2 p-2 flex justify-between cursor-pointer">
                        <div class="flex space-x-1"
                             x-on:click="$dispatch('open-search-destination'); $dispatch('close-search-main')">
                            <div>
                                {{ getSelectedDestination() }}
                            </div>
                            <div v-if="selectedDestination.length > 1" class="text-sm">
                                +{{ selectedDestination.length - 1 }}
                            </div>
                        </div>
                    </div>
                    <div v-else class="border-darker-blue border-2 p-2 flex justify-between cursor-pointer text-center hover:border-sc-orange"
                         x-on:click="$dispatch('open-search-destination'); $dispatch('close-search-main')">
                        {{$t('Destinations', langmin)}}
                    </div>
                </div>
                <div class="hidden lg:inline-block relative">
                    <div v-if="this.loading" class="absolute w-full h-full bg-black bg-opacity-10 flex items-center justify-center align-middle">
                        <div class="w-8 h-8 mx-auto py-auto" role="status">
                            <svg aria-hidden="true" class="inline w-full h-full text-sc-orange animate-spin fill-white" viewBox="0 0 100 101" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z" fill="white"></path>
                                <path d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z" fill="#fbc756"></path>
                            </svg>
                            <span class="sr-only">Loading...</span>
                        </div>
                    </div>
                    <div v-if="this.selectedDate.length > 0"
                         class="bg-sc-orange text-white font-bold-500 border-sc-orange border-2 p-2 flex justify-between cursor-pointer">
                        <div class="flex space-x-1"
                             x-on:click="$dispatch('open-search-date'); $dispatch('close-search-main')">
                            <div>
                                {{ getSelectedDate() }}
                            </div>
                            <div v-if="selectedDate.length > 1" class="text-sm">
                                +{{ selectedDate.length - 1 }}
                            </div>
                        </div>
                    </div>
                    <div v-else class="border-darker-blue border-2 p-2 flex justify-between cursor-pointer text-center hover:border-sc-orange"
                         x-on:click="$dispatch('open-search-date'); $dispatch('close-search-main')">
                        {{$t('Departure_dates', langmin)}}
                    </div>
                </div>
                <div class="hidden lg:inline-block relative">
                    <div v-if="this.loading" class="absolute w-full h-full bg-black bg-opacity-10 flex items-center justify-center align-middle">
                        <div class="w-8 h-8 mx-auto py-auto" role="status">
                            <svg aria-hidden="true" class="inline w-full h-full text-sc-orange animate-spin fill-white" viewBox="0 0 100 101" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z" fill="white"></path>
                                <path d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z" fill="#fbc756"></path>
                            </svg>
                            <span class="sr-only">Loading...</span>
                        </div>
                    </div>
                    <div v-if="this.selectedPort.length > 0"
                         class="bg-sc-orange text-white font-bold-500 border-sc-orange border-2 p-2 flex justify-between cursor-pointer">
                        <div class="flex space-x-1"
                             x-on:click="$dispatch('open-search-port'); $dispatch('close-search-main')">
                            <div>
                                {{ getSelectedPort() }}
                            </div>
                            <div v-if="selectedPort.length > 1" class="text-sm">
                                +{{ selectedPort.length - 1 }}
                            </div>
                        </div>
                    </div>
                    <div v-else class="border-darker-blue border-2 p-2 flex justify-between cursor-pointer text-center hover:border-sc-orange"
                         x-on:click="$dispatch('open-search-port'); $dispatch('close-search-main')">
                        {{ $t('Departure_ports', langmin) }}
                    </div>
                </div>
                <div class="hidden lg:inline-block relative">
                    <div v-if="this.loading" class="absolute w-full h-full bg-black bg-opacity-10 flex items-center justify-center align-middle">
                        <div class="w-8 h-8 mx-auto py-auto" role="status">
                            <svg aria-hidden="true" class="inline w-full h-full text-sc-orange animate-spin fill-white" viewBox="0 0 100 101" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z" fill="white"></path>
                                <path d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z" fill="#fbc756"></path>
                            </svg>
                            <span class="sr-only">Loading...</span>
                        </div>
                    </div>
                    <div v-if="selectedDuration" class="bg-sc-orange text-white font-bold-500 border-sc-orange border-2 p-2 flex justify-between cursor-pointer">
                        <div class="flex space-x-1"
                             x-on:click="$dispatch('open-search-duration'); $dispatch('close-search-main')">
                            <div>
                                {{ getSelectedDuration() }}
                            </div>
                        </div>
                    </div>
                    <div v-else class="border-darker-blue border-2 p-2 flex justify-between cursor-pointer text-center hover:border-sc-orange"
                         x-on:click="$dispatch('open-search-duration'); $dispatch('close-search-main')">
                        {{$t('Duration', langmin)}}
                    </div>
                </div>
                <div class="hidden lg:inline-block relative">
                    <div v-if="this.loading" class="absolute w-full h-full bg-black bg-opacity-10 flex items-center justify-center align-middle">
                        <div class="w-8 h-8 mx-auto py-auto" role="status">
                            <svg aria-hidden="true" class="inline w-full h-full text-sc-orange animate-spin fill-white" viewBox="0 0 100 101" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z" fill="white"></path>
                                <path d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z" fill="#fbc756"></path>
                            </svg>
                            <span class="sr-only">Loading...</span>
                        </div>
                    </div>
                    <div v-if="this.selectedCompany.length > 0"
                         class="bg-sc-orange text-white font-bold-500 border-sc-orange border-2 p-2 flex justify-between cursor-pointer">
                        <div class="flex space-x-1"
                             x-on:click="$dispatch('open-search-company'); $dispatch('close-search-main')">
                            <div>
                                {{ getSelectedCompany() }}
                            </div>
                            <div v-if="selectedCompany.length > 1 && selectedCompany.length < myCompanies.length" class="text-sm">
                                +{{ selectedCompany.length - 1 }}
                            </div>
                        </div>
                    </div>
                    <div v-else class="border-darker-blue border-2 p-2 flex justify-between cursor-pointer text-center hover:border-sc-orange"
                         x-on:click="$dispatch('open-search-company'); $dispatch('close-search-main')">
                        {{$t('Companies', langmin)}}
                    </div>
                </div>
                <div class="hidden lg:inline-block relative">
                    <div v-if="this.loading" class="absolute w-full h-full bg-black bg-opacity-10 flex items-center justify-center align-middle">
                        <div class="w-8 h-8 mx-auto py-auto" role="status">
                            <svg aria-hidden="true" class="inline w-full h-full text-sc-orange animate-spin fill-white" viewBox="0 0 100 101" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z" fill="white"></path>
                                <path d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z" fill="#fbc756"></path>
                            </svg>
                            <span class="sr-only">Loading...</span>
                        </div>
                    </div>
                    <div v-if="this.selectedShip.length > 0"
                         class="bg-sc-orange text-white font-bold-500 border-sc-orange border-2 p-2 flex justify-between cursor-pointer">
                        <div class="flex space-x-1"
                             x-on:click="$dispatch('open-search-ship'); $dispatch('close-search-main')">
                            <div>
                                {{ getSelectedShip() }}
                            </div>
                            <div v-if="selectedShip.length > 1" class="text-sm">
                                +{{ selectedShip.length - 1 }}
                            </div>
                        </div>
                    </div>
                    <div v-else class="border-darker-blue border-2 p-2 flex justify-between cursor-pointer text-center hover:border-sc-orange"
                         x-on:click="$dispatch('open-search-ship'); $dispatch('close-search-main')">
                        {{$t('Ships', langmin)}}
                    </div>
                </div>
                <div class="hidden lg:inline-block relative">
                    <div v-if="this.loading" class="absolute w-full h-full bg-black bg-opacity-10 flex items-center justify-center align-middle">
                        <div class="w-8 h-8 mx-auto py-auto" role="status">
                            <svg aria-hidden="true" class="inline w-full h-full text-sc-orange animate-spin fill-white" viewBox="0 0 100 101" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z" fill="white"></path>
                                <path d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z" fill="#fbc756"></path>
                            </svg>
                            <span class="sr-only">Loading...</span>
                        </div>
                    </div>
                    <div v-if="this.selectedPrice > 0"
                         class="bg-sc-orange text-white font-bold-500 border-sc-orange border-2 p-2 flex justify-between cursor-pointer">
                        <div class="flex space-x-1"
                             x-on:click="$dispatch('open-search-price'); $dispatch('close-search-main')">
                            <div>
                                {{ textBudget(selectedPrice) }}
                            </div>
                        </div>
                    </div>
                    <div v-else class="border-darker-blue border-2 p-2 flex justify-between cursor-pointer text-center hover:border-sc-orange"
                         x-on:click="$dispatch('open-search-price'); $dispatch('close-search-main')">
                        {{$t('Budget', langmin)}}
                    </div>
                </div>
                <div class="hidden lg:inline-block relative">
                    <div v-if="this.loading" class="absolute w-full h-full bg-black bg-opacity-10 flex items-center justify-center align-middle">
                        <div class="w-8 h-8 mx-auto py-auto" role="status">
                            <svg aria-hidden="true" class="inline w-full h-full text-sc-orange animate-spin fill-white" viewBox="0 0 100 101" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z" fill="white"></path>
                                <path d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z" fill="#fbc756"></path>
                            </svg>
                            <span class="sr-only">Loading...</span>
                        </div>
                    </div>
                    <div v-if="this.selectedCountries.length > 0"
                         class="bg-sc-orange text-white font-bold-500 border-sc-orange border-2 p-2 flex justify-between cursor-pointer">
                        <div class="flex space-x-1"
                             x-on:click="$dispatch('open-search-country'); $dispatch('close-search-main')">
                            <div>
                                {{ getSelectedCountry() }}
                            </div>
                          <div v-if="selectedCountries.length > 1" class="text-sm">
                            +{{ selectedCountries.length - 1 }}
                          </div>
                        </div>
                    </div>
                    <div v-else class="border-darker-blue border-2 p-2 flex justify-between cursor-pointer text-center hover:border-sc-orange"
                         x-on:click="$dispatch('open-search-country'); $dispatch('close-search-main')">
                        {{$t('country', langmin)}}
                    </div>
                </div>
                <div class="inline-block">
                    <div class="relative">
                        <div v-if="this.loading" class="absolute w-full h-full bg-black bg-opacity-10 flex items-center justify-center align-middle">
                            <div class="w-8 h-8 mx-auto py-auto" role="status">
                                <svg aria-hidden="true" class="inline w-full h-full text-sc-orange animate-spin fill-white" viewBox="0 0 100 101" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z" fill="white"></path>
                                    <path d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z" fill="#fbc756"></path>
                                </svg>
                                <span class="sr-only">Loading...</span>
                            </div>
                        </div>
                        <div class="hidden border-darker-blue border-2 p-2 lg:flex justify-between cursor-pointer text-center hover:border-sc-orange relative"
                             x-on:click="$dispatch('open-search-main')">
                            {{$t('See_all_filters', langmin)}}
                        </div>
                    </div>
                    <div class="lg:hidden border-darker-blue border-2 p-2 flex justify-between cursor-pointer text-center hover:border-sc-orange"
                         x-on:click="$dispatch('open-search-main')">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 11-3 0m3 0a1.5 1.5 0 10-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-9.75 0h9.75" />
                        </svg>
                        {{$t('Filter_my_result', langmin)}}
                    </div>
                </div>
                <div class="hidden lg:inline-block">
                    <div class="relative">
                        <div v-if="this.loading" class="absolute w-full h-full bg-black bg-opacity-10 flex items-center justify-center align-middle">
                            <div class="w-8 h-8 mx-auto py-auto" role="status">
                                <svg aria-hidden="true" class="inline w-full h-full text-sc-orange animate-spin fill-white" viewBox="0 0 100 101" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z" fill="white"></path>
                                    <path d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z" fill="#fbc756"></path>
                                </svg>
                                <span class="sr-only">Loading...</span>
                            </div>
                        </div>
                        <div class="border-gray-300 text-white font-semibold bg-gray-300 border-2 p-2 flex justify-between cursor-pointer text-center hover:border-white"
                             v-on:click="resetFilters(); search(); updateSearch()">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 12c0-1.232-.046-2.453-.138-3.662a4.006 4.006 0 00-3.7-3.7 48.678 48.678 0 00-7.324 0 4.006 4.006 0 00-3.7 3.7c-.017.22-.032.441-.046.662M19.5 12l3-3m-3 3l-3-3m-12 3c0 1.232.046 2.453.138 3.662a4.006 4.006 0 003.7 3.7 48.656 48.656 0 007.324 0 4.006 4.006 0 003.7-3.7c.017-.22.032-.441.046-.662M4.5 12l3 3m-3-3l-3 3" />
                            </svg>
                            {{$t('Reset_filters', langmin)}}
                        </div>
                    </div>
                </div>
            </div>
            <div class="hidden lg:inline-block">
                <select
                        v-model="selectedSort"
                        :class="(this.selectedSort == '' ? 'border-darker-blue' : 'border-sc-orange') + ' w-fit bg-white border-b-2 pr-2 flex justify-between cursor-pointer text-left pl-0 p-3'"
                        v-on:change="updateSearch(); search()">
                    <option v-for="(sort, index) in sorts" :value="sort.value" selected>
                        <span v-if="this.selectedSort == $t(sort.value, langmin)">{{ $t('filter_by', langmin) }}</span>
                        {{ $t(sort.text, langmin) }}
                    </option>
                </select>
            </div>
        </div>
    </div>
    <div class="bg-gray-100 text-darker-blue">
        <div class="fixed inset-0 z-30" x-data="{ open: false }" x-init="
                $watch('open', value => {
                  if (value === true) { document.body.classList.add('overflow-hidden') }
                  else { document.body.classList.remove('overflow-hidden') }
                });" x-on:close-search-destination.window="open = false"
             x-on:keydown.window.escape="open = false"
             x-on:open-search-destination.window="open = true"
             x-show="open">
            <div class="absolute inset-0">
                <div aria-hidden="true" class="absolute inset-0 bg-gray-500 bg-opacity-75 transition-opacity"
                     x-on:click="$dispatch('close-search-destination')" x-transition:enter="ease-in-out duration-500"
                     x-transition:enter-end="opacity-100" x-transition:enter-start="opacity-0"
                     x-transition:leave="ease-in-out duration-500" x-transition:leave-end="opacity-0"
                     x-transition:leave-start="opacity-100"></div>
                <section aria-labelledby="slide-over-heading" class="absolute inset-y-0 right-0 max-w-full flex">
                    <div class="w-screen max-w-md"
                         x-description="Slide-over panel, show/hide based on slide-over state." x-show="open"
                         x-transition:enter="transform transition ease-in-out duration-500 sm:duration-700"
                         x-transition:enter-end="translate-x-0" x-transition:enter-start="translate-x-full"
                         x-transition:leave="transform transition ease-in-out duration-500 sm:duration-700"
                         x-transition:leave-end="translate-x-full" x-transition:leave-start="translate-x-0">
                        <div
                            class="h-full flex flex-col pt-6 bg-white shadow-xl overflow-auto content-start px-8 relative">
                            <div class="relative w-full">
                                <div class="ml-3 h-7 absolute right-6">
                                    <button class="bg-white rounded-md text-black-400 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                                            x-on:click="open = false" v-on:click="search()">
                                        <span class="sr-only">Close panel</span>
                                        <svg aria-hidden="true" class="h-6 w-6" fill="none"
                                             stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M6 18L18 6M6 6l12 12" stroke-linecap="round" stroke-linejoin="round"
                                                  stroke-width="2"></path>
                                        </svg>
                                    </button>
                                </div>
                                <div class="mt-4 mb-3 text-xl lg:text-4xl">
                                    {{$t('Destinations', langmin)}}
                                </div>
                                <p class="mb-3 text-base">
                                    {{$t('Please_select_one_or_more_destinations', langmin)}}
                                </p>
                                <div class="space-y-8">
                                    <div v-if="getDestinationByParentCode('A').length > 0">
                                        <div class="text-2xl mb-4 text-center text-sc-orange">
                                            {{$t('Mediterranean', langmin)}}
                                        </div>
                                        <div class="grid grid-cols-2 gap-4">
                                            <div v-for="destination in getDestinationByParentCode('A')">
                                                <div class="h-full">
                                                    <div
                                                        class="flex space-x-2 h-full items-center justify-content-center">
                                                        <input :id="destination.code" v-model="selectedDestination"
                                                               :value="destination.code" type="checkbox"/>
                                                        <label class="cursor-pointer" :for="destination.code">{{
                                                                destination.name ?? destination['title_' + lang]
                                                            }}</label>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div v-if="getDestinationByParentCode('B').length > 0">
                                        <div class="text-2xl mb-4 text-center text-sc-orange">
                                            {{$t('North_Europe', langmin)}}
                                        </div>
                                        <div class="grid grid-cols-2 gap-4">
                                            <div v-for="destination in getDestinationByParentCode('B')">
                                                <div class="h-full">
                                                    <div
                                                        class="flex space-x-2 h-full items-center justify-content-center">
                                                        <input :id="destination.code" v-model="selectedDestination"
                                                               :value="destination.code" type="checkbox"/>
                                                        <label class="cursor-pointer" :for="destination.code">{{
                                                                destination.name ?? destination['title_' + lang]
                                                            }}</label>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div v-if="getDestinationByParentCode('C').length > 0">
                                        <div class="text-2xl mb-4 text-center text-sc-orange">
                                            {{$t('Caribbean', langmin)}}
                                        </div>
                                        <div class="grid grid-cols-2 gap-4">
                                            <div v-for="destination in getDestinationByParentCode('C')">
                                                <div class="h-full">
                                                    <div
                                                        class="flex space-x-2 h-full items-center justify-content-center">
                                                        <input :id="destination.code" v-model="selectedDestination"
                                                               :value="destination.code" type="checkbox"/>
                                                        <label class="cursor-pointer" :for="destination.code">{{
                                                                destination.name ?? destination['title_' + lang]
                                                            }}</label>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div v-if="getDestinationByParentCode('D').length > 0">
                                        <div class="text-2xl mb-4 text-center text-sc-orange">
                                            {{$t('South_America', langmin)}}
                                        </div>
                                        <div class="grid grid-cols-2 gap-4">
                                            <div v-for="destination in getDestinationByParentCode('D')">
                                                <div class="h-full">
                                                    <div
                                                        class="flex space-x-2 h-full items-center justify-content-center">
                                                        <input :id="destination.code" v-model="selectedDestination"
                                                               :value="destination.code" type="checkbox"/>
                                                        <label class="cursor-pointer" :for="destination.code">{{
                                                                destination.name ?? destination['title_' + lang]
                                                            }}</label>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div v-if="getDestinationByParentCode('E').length > 0">
                                        <div class="text-2xl mb-4 text-center text-sc-orange">
                                            {{$t('North_America', langmin)}}
                                        </div>
                                        <div class="grid grid-cols-2 gap-4">
                                            <div v-for="destination in getDestinationByParentCode('E')">
                                                <div class="h-full">
                                                    <div
                                                        class="flex space-x-2 h-full items-center justify-content-center">
                                                        <input :id="destination.code" v-model="selectedDestination"
                                                               :value="destination.code" type="checkbox"/>
                                                        <label class="cursor-pointer" :for="destination.code">{{
                                                                destination.name ?? destination['title_' + lang]
                                                            }}</label>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div v-if="getDestinationByParentCode('F').length > 0">
                                        <div class="text-2xl mb-4 text-center text-sc-orange">
                                            {{$t('Middle_East', langmin)}}
                                        </div>
                                        <div class="grid grid-cols-2 gap-4">
                                            <div v-for="destination in getDestinationByParentCode('F')">
                                                <div class="h-full">
                                                    <div
                                                        class="flex space-x-2 h-full items-center justify-content-center">
                                                        <input :id="destination.code" v-model="selectedDestination"
                                                               :value="destination.code" type="checkbox"/>
                                                        <label class="cursor-pointer" :for="destination.code">{{
                                                                destination.name ?? destination['title_' + lang]
                                                            }}</label>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div v-if="getDestinationByParentCode('H').length > 0">
                                        <div class="text-2xl mb-4 text-center text-sc-orange">
                                            {{$t('Asia - Far East', langmin)}}
                                        </div>
                                        <div class="grid grid-cols-2 gap-4">
                                            <div v-for="destination in getDestinationByParentCode('H')">
                                                <div class="h-full">
                                                    <div
                                                        class="flex space-x-2 h-full items-center justify-content-center">
                                                        <input :id="destination.code" v-model="selectedDestination"
                                                               :value="destination.code" type="checkbox"/>
                                                        <label class="cursor-pointer" :for="destination.code">{{
                                                                destination.name ?? destination['title_' + lang]
                                                            }}</label>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div v-if="getDestinationByParentCode('I').length > 0">
                                        <div class="text-2xl mb-4 text-center text-sc-orange">
                                            {{$t('Pacific_and_Polynesia', langmin)}}
                                        </div>
                                        <div class="grid grid-cols-2 gap-4">
                                            <div v-for="destination in getDestinationByParentCode('I')">
                                                <div class="h-full">
                                                    <div
                                                        class="flex space-x-2 h-full items-center justify-content-center">
                                                        <input :id="destination.code" v-model="selectedDestination"
                                                               :value="destination.code" type="checkbox"/>
                                                        <label class="cursor-pointer" :for="destination.code">{{
                                                                destination.name ?? destination['title_' + lang]
                                                            }}</label>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div v-if="getDestinationByParentCode('J').length > 0">
                                        <div class="text-2xl mb-4 text-center text-sc-orange">
                                            {{$t('Australia_and_New_Zealand', langmin)}}
                                        </div>
                                        <div class="grid grid-cols-2 gap-4">
                                            <div v-for="destination in getDestinationByParentCode('J')">
                                                <div class="h-full">
                                                    <div
                                                        class="flex space-x-2 h-full items-center justify-content-center">
                                                        <input :id="destination.code" v-model="selectedDestination"
                                                               :value="destination.code" type="checkbox"/>
                                                        <label class="cursor-pointer" :for="destination.code">{{
                                                                destination.name ?? destination['title_' + lang]
                                                            }}</label>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div v-if="getDestinationByParentCode('K').length > 0">
                                        <div class="text-2xl mb-4 text-center text-sc-orange">
                                            {{$t('Polar_Regions', langmin)}}
                                        </div>
                                        <div class="grid grid-cols-2 gap-4">
                                            <div v-for="destination in getDestinationByParentCode('K')">
                                                <div class="h-full">
                                                    <div
                                                        class="flex space-x-2 h-full items-center justify-content-center">
                                                        <input :id="destination.code" v-model="selectedDestination"
                                                               :value="destination.code" type="checkbox"/>
                                                        <label class="cursor-pointer" :for="destination.code">{{
                                                                destination.name ?? destination['title_' + lang]
                                                            }}</label>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div v-if="getDestinationByParentCode('L').length > 0">
                                        <div class="text-2xl mb-4 text-center text-sc-orange">
                                            {{$t('Transatlantic_Long_trip_Repositioning', langmin)}}
                                        </div>
                                        <div class="grid grid-cols-2 gap-4">
                                            <div v-for="destination in getDestinationByParentCode('L')">
                                                <div class="h-full">
                                                    <div
                                                        class="flex space-x-2 h-full items-center justify-content-center">
                                                        <input :id="destination.code" v-model="selectedDestination"
                                                               :value="destination.code" type="checkbox"/>
                                                        <label class="cursor-pointer" :for="destination.code">{{
                                                                destination.name ?? destination['title_' + lang]
                                                            }}</label>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div v-if="getDestinationByParentCode('M').length > 0">
                                        <div class="text-2xl mb-4 text-center text-sc-orange">
                                            {{$t('World_tour', langmin)}}
                                        </div>
                                        <div class="grid grid-cols-2 gap-4">
                                            <div v-for="destination in getDestinationByParentCode('M')">
                                                <div class="h-full">
                                                    <div
                                                        class="flex space-x-2 h-full items-center justify-content-center">
                                                        <input :id="destination.code" v-model="selectedDestination"
                                                               :value="destination.code" type="checkbox"/>
                                                        <label class="cursor-pointer" :for="destination.code">{{
                                                                destination.name ?? destination['title_' + lang]
                                                            }}</label>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div v-if="getDestinationByParentCode('G').length > 0">
                                        <div class="text-2xl mb-4 text-center text-sc-orange">
                                            {{$t('Indian_Ocean-Africa', langmin)}}
                                        </div>
                                        <div class="grid grid-cols-2 gap-4">
                                            <div v-for="destination in getDestinationByParentCode('G')">
                                                <div class="h-full">
                                                    <div
                                                        class="flex space-x-2 h-full items-center justify-content-center">
                                                        <input :id="destination.code" v-model="selectedDestination"
                                                               :value="destination.code" type="checkbox"/>
                                                        <label class="cursor-pointer" :for="destination.code">{{
                                                                destination.name ?? destination['title_' + lang]
                                                            }}</label>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div v-if="getDestinationByParentCode('N').length > 0">
                                        <div class="text-2xl mb-4 text-center text-sc-orange">
                                            {{$t('World_tour', langmin)}}
                                        </div>
                                        <div class="grid grid-cols-2 gap-4">
                                            <div v-for="destination in getDestinationByParentCode('N')">
                                                <div class="h-full">
                                                    <div
                                                        class="flex space-x-2 h-full items-center justify-content-center">
                                                        <input :id="destination.code" v-model="selectedDestination"
                                                               :value="destination.code" type="checkbox"/>
                                                        <label class="cursor-pointer" :for="destination.code">{{
                                                                destination.name ?? destination['title_' + lang]
                                                            }}</label>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div class="bg-white sticky bottom-0">
                                  <button class="bg-sc-orange text-white p-2 w-full mb-2 font-bold text-lg"
                                          x-on:click="$dispatch('close-search-destination'); $dispatch('open-search-main')"
                                          v-on:click="updateSearch">
                                    {{$t('Confirm', langmin)}}
                                  </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    </div>
    <div class="bg-gray-100 text-darker-blue">
        <div class="fixed inset-0 z-30" x-data="{ open: false }" x-init="
                $watch('open', value => {
                  if (value === true) { document.body.classList.add('overflow-hidden') }
                  else { document.body.classList.remove('overflow-hidden') }
                });" x-on:close-search-date.window="open = false"
             x-on:keydown.window.escape="open = false"
             x-on:open-search-date.window="open = true"
             x-show="open">
            <div class="absolute inset-0">
                <div aria-hidden="true" class="absolute inset-0 bg-gray-500 bg-opacity-75 transition-opacity"
                     x-on:click="$dispatch('close-search-date')" x-transition:enter="ease-in-out duration-500"
                     x-transition:enter-end="opacity-100" x-transition:enter-start="opacity-0"
                     x-transition:leave="ease-in-out duration-500" x-transition:leave-end="opacity-0"
                     x-transition:leave-start="opacity-100"></div>
                <section aria-labelledby="slide-over-heading" class="absolute inset-y-0 right-0 max-w-full flex">
                    <div class="w-screen max-w-md"
                         x-description="Slide-over panel, show/hide based on slide-over state." x-show="open"
                         x-transition:enter="transform transition ease-in-out duration-500 sm:duration-700"
                         x-transition:enter-end="translate-x-0" x-transition:enter-start="translate-x-full"
                         x-transition:leave="transform transition ease-in-out duration-500 sm:duration-700"
                         x-transition:leave-end="translate-x-full" x-transition:leave-start="translate-x-0">
                        <div
                            class="h-full flex flex-col pt-6 bg-white shadow-xl overflow-auto content-start px-8 relative">
                            <div class="relative w-full">
                                <div class="ml-3 h-7 absolute right-6">
                                    <button class="bg-white rounded-md text-black-400 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                                            x-on:click="open = false" v-on:click="search()">
                                        <span class="sr-only">Close panel</span>
                                        <svg aria-hidden="true" class="h-6 w-6" fill="none"
                                             stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M6 18L18 6M6 6l12 12" stroke-linecap="round" stroke-linejoin="round"
                                                  stroke-width="2"></path>
                                        </svg>
                                    </button>
                                </div>
                                <div class="mt-4 mb-3 text-xl lg:text-4xl">
                                    {{$t('Departure_dates', langmin)}}
                                </div>
                                <p class="mb-3 text-base">
                                    {{$t('Please_select_one_or_more_departure_months', langmin)}}
                                </p>
                                <div class="space-y-8">
                                    <div v-for="year in getFourNextYearIncludeCurrent">
                                        <div class="text-2xl mb-4 text-center text-sc-orange">
                                            {{ year }}
                                        </div>
                                        <div class="grid grid-cols-4 gap-2">
                                            <div v-for="month in moment.monthsShort()"
                                                 :class="{
                                                  'line-through !cursor-not-allowed text-gray-400' : isUnavailable(year + '-' + moment().month(month).format('MM')),
                                                  'text-center hover:bg-sc-orange text-white bg-primary': !isUnavailable(year + '-' + moment().month(month).format('MM')) && !selectedDate.find(element => element === year + '-' + moment().month(month).format('MM')),
                                                  'bg-sc-orange text-white text-center': selectedDate.find(element => element === year + '-' + moment().month(month).format('MM'))
                                                 }"
                                                 class="text-center">
                                                <input :id="year + '-' + moment().month(month).format('MM')"
                                                       v-model="selectedDate"
                                                       :disabled="isUnavailable(year + '-' + moment().month(month).format('MM'))"
                                                       :value="year + '-' + moment().month(month).format('MM')"
                                                       class="hidden"
                                                       type="checkbox"/>
                                                <label :for="year + '-' + moment().month(month).format('MM')"
                                                       class="block w-full text-lg"
                                                       :class="{
                                                        '!cursor-not-allowed' : isUnavailable(year + '-' + moment().month(month).format('MM')),
                                                        'cursor-pointer' : !isUnavailable(year + '-' + moment().month(month).format('MM'))
                                                       }"
                                                >{{
                                                        month
                                                    }}</label>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                              <div class="bg-white sticky bottom-0 mt-2">
                                <button class="bg-sc-orange text-white p-2 w-full mb-2 font-bold text-lg"
                                        x-on:click="$dispatch('close-search-date'); $dispatch('open-search-main')"
                                        v-on:click="updateSearch">
                                    {{$t('Confirm', langmin)}}
                                </button>
                              </div>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    </div>
    <div class="bg-gray-100 text-darker-blue">
        <div class="fixed inset-0 z-30" x-data="{ open: false }" x-init="
                $watch('open', value => {
                  if (value === true) { document.body.classList.add('overflow-hidden') }
                  else { document.body.classList.remove('overflow-hidden') }
                });" x-on:close-search-port.window="open = false"
             x-on:keydown.window.escape="open = false"
             x-on:open-search-port.window="open = true"
             x-show="open">
            <div class="absolute inset-0">
                <div aria-hidden="true" class="absolute inset-0 bg-gray-500 bg-opacity-75 transition-opacity"
                     x-on:click="$dispatch('close-search-port')" x-transition:enter="ease-in-out duration-500"
                     x-transition:enter-end="opacity-100" x-transition:enter-start="opacity-0"
                     x-transition:leave="ease-in-out duration-500" x-transition:leave-end="opacity-0"
                     x-transition:leave-start="opacity-100"></div>
                <section aria-labelledby="slide-over-heading" class="absolute inset-y-0 right-0 max-w-full flex">
                    <div class="w-screen max-w-md"
                         x-description="Slide-over panel, show/hide based on slide-over state." x-show="open"
                         x-transition:enter="transform transition ease-in-out duration-500 sm:duration-700"
                         x-transition:enter-end="translate-x-0" x-transition:enter-start="translate-x-full"
                         x-transition:leave="transform transition ease-in-out duration-500 sm:duration-700"
                         x-transition:leave-end="translate-x-full" x-transition:leave-start="translate-x-0">
                        <div
                            class="h-full flex flex-col pt-6 bg-white shadow-xl overflow-auto content-start px-8 relative">
                            <div class="relative w-full">
                                <div class="ml-3 h-7 absolute right-6">
                                    <button class="bg-white rounded-md text-black-400 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                                            x-on:click="open = false" v-on:click="search()">
                                        <span class="sr-only">Close panel</span>
                                        <svg aria-hidden="true" class="h-6 w-6" fill="none"
                                             stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M6 18L18 6M6 6l12 12" stroke-linecap="round" stroke-linejoin="round"
                                                  stroke-width="2"></path>
                                        </svg>
                                    </button>
                                </div>
                                <div class="mt-4 mb-3 text-xl lg:text-4xl">
                                    {{$t('Departure_ports', langmin)}}
                                </div>
                                <p class="mb-3 text-basel">
                                    {{$t('Please_select_the_port(s)_of_departure', langmin)}}
                                </p>
                                <div class="space-y-8">
                                    <div>
                                        <div v-if="getTopPortsSorted().length > 0">
                                            <div class="text-2xl mb-4 text-center text-sc-orange">
                                                {{$t('The_most_frequented', langmin)}}
                                            </div>
                                            <div class="grid grid-cols-2 gap-4">
                                                <div v-for="port in getTopPortsSorted()">
                                                    <div class="h-full">
                                                        <div
                                                            class="flex space-x-2 h-full items-center justify-content-center">
                                                            <input :id="port.code" v-model="selectedPort" :value="port.code"
                                                                   type="checkbox"/>
                                                            <label :for="port.code">{{ port.name ?? port['name_' + lang] }}</label>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div v-else>
                                            {{$t('No_cruise_matches_your_search', langmin)}}
                                        </div>
                                    </div>
                                    <div>
                                        <div class="text-2xl mb-4 text-center text-sc-orange">
                                            {{$t('All_the_ports', langmin)}}
                                        </div>
                                        <div class="grid grid-cols-2 gap-4">
                                            <div v-for="port in getPortsWithoutTopSorted()">
                                                <div class="h-full">
                                                    <div
                                                        class="flex space-x-2 h-full items-center justify-content-center">
                                                        <input :id="port.code" v-model="selectedPort" :value="port.code"
                                                               type="checkbox"/>
                                                        <label class="cursor-pointer" :for="port.code">{{ port.name ?? port['name_' + lang] }}</label>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                              <div class="bg-white sticky bottom-0 mt-2">
                                <button class="bg-sc-orange text-white p-2 w-full mb-2 font-bold text-lg"
                                        x-on:click="$dispatch('close-search-port'); $dispatch('open-search-main')"
                                        v-on:click="updateSearch">
                                    {{$t('Confirm', langmin)}}
                                </button>
                              </div>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    </div>
    <div class="bg-gray-100 text-darker-blue">
        <div class="fixed inset-0 z-30" x-data="{ open: false }" x-init="
                $watch('open', value => {
                  if (value === true) { document.body.classList.add('overflow-hidden') }
                  else { document.body.classList.remove('overflow-hidden') }
                });" x-on:close-search-company.window="open = false"
             x-on:keydown.window.escape="open = false"
             x-on:open-search-company.window="open = true"
             x-show="open">
            <div class="absolute inset-0">
                <div aria-hidden="true" class="absolute inset-0 bg-gray-500 bg-opacity-75 transition-opacity"
                     x-on:click="$dispatch('close-search-company')" x-transition:enter="ease-in-out duration-500"
                     x-transition:enter-end="opacity-100" x-transition:enter-start="opacity-0"
                     x-transition:leave="ease-in-out duration-500" x-transition:leave-end="opacity-0"
                     x-transition:leave-start="opacity-100"></div>
                <section aria-labelledby="slide-over-heading" class="absolute inset-y-0 right-0 max-w-full flex">
                    <div class="w-screen max-w-md"
                         x-description="Slide-over panel, show/hide based on slide-over state." x-show="open"
                         x-transition:enter="transform transition ease-in-out duration-500 sm:duration-700"
                         x-transition:enter-end="translate-x-0" x-transition:enter-start="translate-x-full"
                         x-transition:leave="transform transition ease-in-out duration-500 sm:duration-700"
                         x-transition:leave-end="translate-x-full" x-transition:leave-start="translate-x-0">
                        <div
                            class="h-full flex flex-col pt-6 bg-white shadow-xl overflow-auto content-start px-8 relative">
                            <div class="relative w-full">
                                <div class="ml-3 h-7 absolute right-6">
                                    <button class="bg-white rounded-md text-black-400 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                                            x-on:click="open = false" v-on:click="search()">
                                        <span class="sr-only">Close panel</span>
                                        <svg aria-hidden="true" class="h-6 w-6" fill="none"
                                             stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M6 18L18 6M6 6l12 12" stroke-linecap="round" stroke-linejoin="round"
                                                  stroke-width="2"></path>
                                        </svg>
                                    </button>
                                </div>
                                <div class="mt-4 mb-3 text-xl lg:text-4xl">
                                    {{$t('Companies', langmin)}}
                                </div>
                                <p class="mb-3 text-base">
                                    {{$t('Choose_the_company_or_companies_for_your_future_cruise', langmin)}}
                                </p>
                                <div class="space-y-8">
                                    <div>
                                        <div class="grid grid-cols-2 gap-4">
                                            <div v-for="company in myCompanies">
                                                <div class="h-full">
                                                    <div
                                                        class="flex space-x-2 py-2 h-full items-center justify-content-center text-lg">
                                                        <input :id="company.company_code ?? company.code"
                                                               v-model="selectedCompany"
                                                               :value="company.company_code ?? company.code"
                                                               type="checkbox"/>
                                                        <label class="cursor-pointer" :for="company.company_code ?? company.code">{{
                                                                company['name_' + lang] ?? company.name
                                                            }}</label>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                              <div class="bg-white sticky bottom-0">
                                <button class="bg-sc-orange text-white p-2 w-full mb-2 font-bold text-lg"
                                        x-on:click="$dispatch('close-search-company'); $dispatch('open-search-main')"
                                        v-on:click="updateSearch">
                                    {{$t('Confirm', langmin)}}
                                </button>
                              </div>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    </div>
    <div class="bg-gray-100 text-darker-blue">
        <div class="fixed inset-0 z-30" x-data="{ open: false }" x-init="
                $watch('open', value => {
                  if (value === true) { document.body.classList.add('overflow-hidden') }
                  else { document.body.classList.remove('overflow-hidden') }
                });" x-on:close-search-duration.window="open = false"
             x-on:keydown.window.escape="open = false"
             x-on:open-search-duration.window="open = true"
             x-show="open">
            <div class="absolute inset-0">
                <div aria-hidden="true" class="absolute inset-0 bg-gray-500 bg-opacity-75 transition-opacity"
                     x-on:click="$dispatch('close-search-duration')" x-transition:enter="ease-in-out duration-500"
                     x-transition:enter-end="opacity-100" x-transition:enter-start="opacity-0"
                     x-transition:leave="ease-in-out duration-500" x-transition:leave-end="opacity-0"
                     x-transition:leave-start="opacity-100"></div>
                <section aria-labelledby="slide-over-heading" class="absolute inset-y-0 right-0 max-w-full flex">
                    <div class="w-screen max-w-md"
                         x-description="Slide-over panel, show/hide based on slide-over state." x-show="open"
                         x-transition:enter="transform transition ease-in-out duration-500 sm:duration-700"
                         x-transition:enter-end="translate-x-0" x-transition:enter-start="translate-x-full"
                         x-transition:leave="transform transition ease-in-out duration-500 sm:duration-700"
                         x-transition:leave-end="translate-x-full" x-transition:leave-start="translate-x-0">
                        <div
                            class="h-full flex flex-col pt-6 bg-white shadow-xl overflow-auto content-start px-8 relative">
                            <div class="relative w-full">
                                <div class="ml-3 h-7 absolute right-6">
                                    <button class="bg-white rounded-md text-black-400 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                                            x-on:click="open = false" v-on:click="search()">
                                        <span class="sr-only">Close panel</span>
                                        <svg aria-hidden="true" class="h-6 w-6" fill="none"
                                             stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M6 18L18 6M6 6l12 12" stroke-linecap="round" stroke-linejoin="round"
                                                  stroke-width="2"></path>
                                        </svg>
                                    </button>
                                </div>
                                <div class="mt-4 mb-3 text-xl lg:text-4xl">
                                    {{$t('Departure_dates', langmin)}}
                                </div>
                                <p class="mb-3 text-base">
                                    {{$t('Please_select_the_duration_of_your_cruise', langmin)}}
                                </p>
                                <div class="space-y-8">
                                    <div v-if="isAvailableDuration('1-6')">
                                        <div class="text-2xl mb-4 text-sc-orange">
                                            {{$t('Mini_cruise', langmin)}}
                                        </div>
                                        <div class="grid grid-cols-2 gap-4">
                                            <div>
                                                <div class="h-full">
                                                    <div
                                                        class="flex space-x-2 h-full items-center justify-content-center">
                                                        <input id="six" v-model="selectedDuration" type="radio"
                                                               value="1-6"/>
                                                        <label class="cursor-pointer" for="six">1 {{$t('to')}} 6 {{$t('days', langmin)}}</label>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div v-if="isAvailableDuration('7-8')">
                                        <div class="text-2xl mb-4 text-sc-orange">
                                            {{$t('A_week', langmin)}}
                                        </div>
                                        <div class="grid grid-cols-2 gap-4">
                                            <div>
                                                <div class="h-full">
                                                    <div
                                                        class="flex space-x-2 h-full items-center justify-content-center">
                                                        <input id="eight" v-model="selectedDuration" type="radio"
                                                               value="7-8"/>
                                                        <label class="cursor-pointer" for="eight">7 {{$t('to')}} 8 {{$t('days', langmin)}}</label>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div v-if="isAvailableDuration('9-12')">
                                        <div class="text-2xl mb-4 text-sc-orange">
                                            {{$t('I_want_more_than_a_week', langmin)}}
                                        </div>
                                        <div class="grid grid-cols-2 gap-4">
                                            <div>
                                                <div class="h-full">
                                                    <div
                                                        class="flex space-x-2 h-full items-center justify-content-center">
                                                        <input id="twelve" v-model="selectedDuration" type="radio"
                                                               value="9-12"/>
                                                        <label class="cursor-pointer" for="twelve">9 {{$t('to')}} 12 {{$t('days', langmin)}}</label>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div v-if="isAvailableDuration('13-90')">
                                        <div class="text-2xl mb-4 text-sc-orange">
                                            {{$t('Long_trips', langmin)}}
                                        </div>
                                        <div class="grid grid-cols-2 gap-4">
                                            <div>
                                                <div class="h-full">
                                                    <div
                                                        class="flex space-x-2 h-full items-center justify-content-center">
                                                        <input id="ninety" v-model="selectedDuration" type="radio"
                                                               value="13-90"/>
                                                        <label class="cursor-pointer" for="ninety">13 {{$t('to')}} 90 {{$t('days', langmin)}}</label>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div v-if="isAvailableDuration('91-999')">
                                        <div class="text-2xl mb-4 text-sc-orange">
                                            {{$t('World_tour', langmin)}}
                                        </div>
                                        <div class="grid grid-cols-2 gap-4">
                                            <div>
                                                <div class="h-full">
                                                    <div
                                                        class="flex space-x-2 h-full items-center justify-content-center">
                                                        <input id="tdm" v-model="selectedDuration" type="radio"
                                                               value="91-999"/>
                                                        <label class="cursor-pointer" for="tdm">{{$t('More_than')}} 90 {{$t('days', langmin)}}</label>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div>
                                        <div class="text-2xl mb-4 text-sc-orange">
                                            {{$t('all_durations', langmin)}}
                                        </div>
                                        <div class="grid grid-cols-2 gap-4">
                                            <div>
                                                <div class="h-full">
                                                    <div
                                                        class="flex space-x-2 h-full items-center justify-content-center">
                                                        <input id="all" v-model="selectedDuration" type="radio"
                                                               value=""/>
                                                        <label class="cursor-pointer" for="all">{{$t('all_durations', langmin)}}</label>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                              <div class="bg-white sticky bottom-0 mt-2">
                                <button class="bg-sc-orange text-white p-2 w-full mb-2 font-bold text-lg"
                                        x-on:click="$dispatch('close-search-duration'); $dispatch('open-search-main')"
                                        v-on:click="updateSearch">
                                    {{$t('Confirm', langmin)}}
                                </button>
                              </div>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    </div>
    <div class="bg-gray-100 text-darker-blue">
        <div class="fixed inset-0 z-30" x-data="{ open: false }" x-init="
                $watch('open', value => {
                  if (value === true) { document.body.classList.add('overflow-hidden') }
                  else { document.body.classList.remove('overflow-hidden') }
                });" x-on:close-search-price.window="open = false"
             x-on:keydown.window.escape="open = false"
             x-on:open-search-price.window="open = true"
             x-show="open">
            <div class="absolute inset-0">
                <div aria-hidden="true" class="absolute inset-0 bg-gray-500 bg-opacity-75 transition-opacity"
                     x-on:click="$dispatch('close-search-price')" x-transition:enter="ease-in-out duration-500"
                     x-transition:enter-end="opacity-100" x-transition:enter-start="opacity-0"
                     x-transition:leave="ease-in-out duration-500" x-transition:leave-end="opacity-0"
                     x-transition:leave-start="opacity-100"></div>
                <section aria-labelledby="slide-over-heading" class="absolute inset-y-0 right-0 max-w-full flex">
                    <div class="w-screen max-w-md"
                         x-description="Slide-over panel, show/hide based on slide-over state." x-show="open"
                         x-transition:enter="transform transition ease-in-out duration-500 sm:duration-700"
                         x-transition:enter-end="translate-x-0" x-transition:enter-start="translate-x-full"
                         x-transition:leave="transform transition ease-in-out duration-500 sm:duration-700"
                         x-transition:leave-end="translate-x-full" x-transition:leave-start="translate-x-0">
                        <div
                            class="h-full flex flex-col pt-6 bg-white shadow-xl overflow-auto content-start px-8 relative">
                            <div class="relative w-full">
                                <div class="ml-3 h-7 absolute right-6">
                                    <button class="bg-white rounded-md text-black-400 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                                            x-on:click="open = false" v-on:click="search()">
                                        <span class="sr-only">Close panel</span>
                                        <svg aria-hidden="true" class="h-6 w-6" fill="none"
                                             stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M6 18L18 6M6 6l12 12" stroke-linecap="round" stroke-linejoin="round"
                                                  stroke-width="2"></path>
                                        </svg>
                                    </button>
                                </div>
                                <div class="mt-4 mb-3 text-xl lg:text-4xl">
                                    {{$t('Budget', langmin)}}
                                </div>
                                <p class="mb-3 text-base">
                                    {{$t('Do_you_have_a_maximum_budget_per_person', langmin)}}
                                </p>
                                <div class="space-y-8">
                                    <div>
                                        <div class="text-2xl mb-4">
                                            {{$t('What_is_your_maximum_budget_per_person', langmin)}}
                                        </div>
                                        <div>
                                            <div>
                                                <div class="h-full">
                                                    <div
                                                        class="flex border border-dark-blue px-2">
                                                        <select v-model="selectedPrice" class="w-full appearance-none p-1">
                                                            <option value="" :selected="selectedPrice === null || selectedPrice === ''">
                                                                {{ $t('No_defined_budget', langmin) }}
                                                            </option>
                                                            <option v-for="budget in myBudgets" :value="budget" :selected="selectedPrice === budget">
                                                                {{ textBudget(budget) }}
                                                            </option>
                                                        </select>
                                                        <div v-if="selectedPrice !== ''" class="cursor-pointer" v-on:click="selectedPrice = ''">
                                                            x
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                              <div class="bg-white sticky bottom-0">
                                <button class="mt-2 bg-sc-orange text-white p-2 w-full mb-2 font-bold text-lg"
                                        x-on:click="$dispatch('close-search-price'); $dispatch('open-search-main')"
                                        v-on:click="updateSearch">
                                    {{$t('Confirm', langmin)}}
                                </button>
                              </div>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    </div>
    <div class="bg-gray-100 text-darker-blue">
        <div class="fixed inset-0 z-30" x-data="{ open: false }" x-init="
                $watch('open', value => {
                  if (value === true) { document.body.classList.add('overflow-hidden') }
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
                            class="h-full flex flex-col pt-6 bg-white shadow-xl overflow-auto content-start px-8 relative">
                            <div class="relative w-full">
                                <div class="ml-3 h-7 absolute right-6">
                                    <button class="bg-white rounded-md text-black-400 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                                            x-on:click="open = false" v-on:click="search()">
                                        <span class="sr-only">Close panel</span>
                                        <svg aria-hidden="true" class="h-6 w-6" fill="none"
                                             stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M6 18L18 6M6 6l12 12" stroke-linecap="round" stroke-linejoin="round"
                                                  stroke-width="2"></path>
                                        </svg>
                                    </button>
                                </div>
                                <div class="mt-4 mb-3 text-xl lg:text-4xl">
                                    {{$t('All_filters', langmin)}}
                                </div>
                                <p class="mb-3 text-base">
                                    {{$t('Here_are_all_the_filters_you_can_use_to_find_the_cruise_of_your_dreams', langmin)}}
                                </p>
                                <div class="space-y-4">
                                    <div>
                                        <div v-if="this.selectedDestination.length > 0"
                                             class="border-sc-orange border-2 p-2 flex justify-between cursor-pointer">
                                            <div class="flex space-x-1"
                                                 x-on:click="$dispatch('open-search-destination'); $dispatch('close-search-main')">
                                                <div>
                                                    {{ getSelectedDestination() }}
                                                </div>
                                                <div v-if="selectedDestination.length > 1 && selectedDestination.length < myDestination.length" class="text-sm">
                                                    +{{ selectedDestination.length - 1 }}
                                                </div>
                                            </div>
                                            <div v-on:click="selectedDestination = []; updateSearch()">
                                                x
                                            </div>
                                        </div>
                                        <div v-else
                                             class="border-darker-blue border-2 p-2 flex justify-between cursor-pointer text-center"
                                             x-on:click="$dispatch('open-search-destination'); $dispatch('close-search-main')">
                                            {{$t('Destinations', langmin)}}
                                        </div>
                                    </div>
                                    <div>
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
                                            <div v-on:click="selectedDate = []; updateSearch()">
                                                x
                                            </div>
                                        </div>
                                        <div v-else
                                             class="border-darker-blue border-2 p-2 flex justify-between cursor-pointer text-center"
                                             x-on:click="$dispatch('open-search-date'); $dispatch('close-search-main')">
                                            {{$t('Departure_dates', langmin)}}
                                        </div>
                                    </div>
                                    <div>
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
                                            <div v-on:click="selectedPort = []; updateSearch()">
                                                x
                                            </div>
                                        </div>
                                        <div v-else
                                             class="border-darker-blue border-2 p-2 flex justify-between cursor-pointer text-center"
                                             x-on:click="$dispatch('open-search-port'); $dispatch('close-search-main')">
                                            {{$t('Departure_ports', langmin)}}
                                        </div>
                                    </div>
                                    <div>
                                        <div v-if="selectedDuration"
                                             class="border-sc-orange border-2 p-2 flex justify-between cursor-pointer">
                                            <div class="flex space-x-1"
                                                 x-on:click="$dispatch('open-search-duration'); $dispatch('close-search-main')">
                                                <div>
                                                    {{ getSelectedDuration() }}
                                                </div>
                                            </div>
                                            <div v-on:click="selectedDuration = null; updateSearch()">
                                                x
                                            </div>
                                        </div>
                                        <div v-else
                                             class="border-darker-blue border-2 p-2 flex justify-between cursor-pointer text-center"
                                             x-on:click="$dispatch('open-search-duration'); $dispatch('close-search-main')">
                                            {{$t('Duration', langmin)}}
                                        </div>
                                    </div>
                                    <div>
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
                                            <div v-on:click="selectedCompany = []; updateSearch()">
                                                x
                                            </div>
                                        </div>
                                        <div v-else
                                             class="border-darker-blue border-2 p-2 flex justify-between cursor-pointer text-center"
                                             x-on:click="$dispatch('open-search-company'); $dispatch('close-search-main')">
                                            {{$t('Companies', langmin)}}
                                        </div>
                                    </div>
                                    <div>
                                        <div v-if="this.selectedShip.length > 0"
                                             class="border-sc-orange border-2 p-2 flex justify-between cursor-pointer">
                                            <div class="flex space-x-1"
                                                 x-on:click="$dispatch('open-search-ship'); $dispatch('close-search-main')">
                                                <div>
                                                    {{ getSelectedShip() }}
                                                </div>
                                                <div v-if="selectedShip.length > 1" class="text-sm">
                                                    +{{ selectedShip.length - 1 }}
                                                </div>
                                            </div>
                                            <div v-on:click="selectedShip = []; updateSearch()">
                                                x
                                            </div>
                                        </div>
                                        <div v-else
                                             class="border-darker-blue border-2 p-2 flex justify-between cursor-pointer text-center"
                                             x-on:click="$dispatch('open-search-ship'); $dispatch('close-search-main')">
                                            {{$t('Ships', langmin)}}
                                        </div>
                                    </div>
                                    <div>
                                        <div v-if="this.selectedPrice > 0"
                                             class="border-sc-orange border-2 p-2 flex justify-between cursor-pointer">
                                            <div class="flex space-x-1"
                                                 x-on:click="$dispatch('open-search-price'); $dispatch('close-search-main')">
                                                <div>
                                                    {{ textBudget(selectedPrice) }}
                                                </div>
                                            </div>
                                            <div v-on:click="selectedPrice = ''">
                                                x
                                            </div>
                                        </div>
                                        <div v-else
                                             class="border-darker-blue border-2 p-2 flex justify-between cursor-pointer text-center"
                                             x-on:click="$dispatch('open-search-price'); $dispatch('close-search-main')">
                                            {{$t('Budget', langmin)}}
                                        </div>
                                    </div>
                                    <div>
                                      <div v-if="this.selectedCountries.length > 0"
                                           class="border-sc-orange border-2 p-2 flex justify-between cursor-pointer">
                                        <div class="flex space-x-1"
                                             x-on:click="$dispatch('open-search-country'); $dispatch('close-search-main')">
                                          <div>
                                            {{ getSelectedCountry() }}
                                          </div>
                                          <div v-if="selectedCountries.length > 1" class="text-sm">
                                            +{{ selectedCountries.length - 1 }}
                                          </div>
                                        </div>
                                        <div v-on:click="selectedCountries = []; updateSearch()">
                                          x
                                        </div>
                                      </div>
                                      <div v-else
                                           class="border-darker-blue border-2 p-2 flex justify-between cursor-pointer text-center"
                                           x-on:click="$dispatch('open-search-country'); $dispatch('close-search-main')">
                                        {{$t('country', langmin)}}
                                      </div>
                                    </div>
                                    <select
                                        v-model="selectedSort"
                                        :class="(this.selectedSort == '' ? 'border-darker-blue' : 'border-sc-orange') + ' w-fit bg-white border-b-2 pr-2 flex justify-between cursor-pointer text-left lg:hidden'"
                                        v-on:change="updateSearch">
                                        <option v-for="sort in sorts" :value="sort.value">
                                            <span v-if="this.selectedSort == $t(sort.value, langmin)">{{ $t('filter_by', langmin) }}</span>
                                            {{ $t(sort.text, langmin) }}
                                        </option>
                                    </select>
                                </div>
                                <div class="mt-8 space-y-2">
                                    <button
                                        class="text-darker-blue border border-darker-blue p-2 sticky bottom-0 w-full"
                                        v-on:click="resetFilters()">
                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6 inline">
                                            <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 12c0-1.232-.046-2.453-.138-3.662a4.006 4.006 0 00-3.7-3.7 48.678 48.678 0 00-7.324 0 4.006 4.006 0 00-3.7 3.7c-.017.22-.032.441-.046.662M19.5 12l3-3m-3 3l-3-3m-12 3c0 1.232.046 2.453.138 3.662a4.006 4.006 0 003.7 3.7 48.656 48.656 0 007.324 0 4.006 4.006 0 003.7-3.7c.017-.22.032-.441.046-.662M4.5 12l3 3m-3-3l-3 3" />
                                        </svg>
                                        {{$t('Reset_filters', langmin)}}
                                    </button>
                                    <button class="bg-sc-orange text-white p-2 sticky bottom-0 w-full font-bold text-lg"
                                            x-on:click="$dispatch('close-search-main');" v-on:click="search()">
                                        {{$t('Search', langmin)}}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    </div>
    <div class="bg-gray-100 text-darker-blue">
        <div class="fixed inset-0 z-30" x-data="{ open: false }" x-init="
                $watch('open', value => {
                  if (value === true) { document.body.classList.add('overflow-hidden') }
                  else { document.body.classList.remove('overflow-hidden') }
                });" x-on:close-search-ship.window="open = false"
             x-on:keydown.window.escape="open = false"
             x-on:open-search-ship.window="open = true"
             x-show="open">
            <div class="absolute inset-0">
                <div aria-hidden="true" class="absolute inset-0 bg-gray-500 bg-opacity-75 transition-opacity"
                     x-on:click="$dispatch('close-search-ship')" x-transition:enter="ease-in-out duration-500"
                     x-transition:enter-end="opacity-100" x-transition:enter-start="opacity-0"
                     x-transition:leave="ease-in-out duration-500" x-transition:leave-end="opacity-0"
                     x-transition:leave-start="opacity-100"></div>
                <section aria-labelledby="slide-over-heading" class="absolute inset-y-0 right-0 max-w-full flex">
                    <div class="w-screen max-w-md"
                         x-description="Slide-over panel, show/hide based on slide-over state." x-show="open"
                         x-transition:enter="transform transition ease-in-out duration-500 sm:duration-700"
                         x-transition:enter-end="translate-x-0" x-transition:enter-start="translate-x-full"
                         x-transition:leave="transform transition ease-in-out duration-500 sm:duration-700"
                         x-transition:leave-end="translate-x-full" x-transition:leave-start="translate-x-0">
                        <div
                            class="h-full flex flex-col pt-6 bg-white shadow-xl overflow-auto content-start px-8 relative">
                            <div class="relative w-full">
                                <div class="ml-3 h-7 absolute right-6">
                                    <button class="bg-white rounded-md text-black-400 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                                            x-on:click="open = false" v-on:click="search()">
                                        <span class="sr-only">Close panel</span>
                                        <svg aria-hidden="true" class="h-6 w-6" fill="none"
                                             stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M6 18L18 6M6 6l12 12" stroke-linecap="round" stroke-linejoin="round"
                                                  stroke-width="2"></path>
                                        </svg>
                                    </button>
                                </div>
                                <div class="mt-4 mb-3 text-xl lg:text-4xl">
                                    {{$t('Cruise_ships', langmin)}}
                                </div>
                                <p class="mb-3 text-base">
                                    {{$t('Choose_the_boat_or_boats_for_your_future_cruise', langmin)}}
                                </p>
                                <div class="space-y-8">
                                    <div v-if="this.selectedCompany.length > 0">
                                        <div v-for="company in myCompanies">
                                            <div v-if="this.selectedCompany.includes(company.code)">
                                                <div class="text-2xl mb-4 text-center text-sc-orange">
                                                    {{ company['name_' + lang] ?? company.name }}
                                                </div>
                                                <div class="grid grid-cols-2 gap-4">
                                                    <div v-for="ship in getShipsByCompanyCodeSorted(company.company_code ?? company.code)">
                                                        <div class="h-full">
                                                            <div class="flex space-x-2 h-full items-center justify-content-center">
                                                                <input :id="ship.code" v-model="selectedShip"
                                                                       :value="ship.code" type="checkbox"/>
                                                                <label class="cursor-pointer" :for="ship.code">{{ ship.name }}</label>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div v-else>
                                        <div v-for="company in myCompanies">
                                            <div class="text-2xl mb-4 text-center text-sc-orange">
                                                {{ company['name_' + lang] ?? company.name }}
                                            </div>
                                            <div class="grid grid-cols-2 gap-4">
                                                <div
                                                    v-for="ship in getShipsByCompanyCodeSorted(company.company_code ?? company.code)">
                                                    <div class="h-full">
                                                        <div
                                                            class="flex space-x-2 h-full items-center justify-content-center">
                                                            <input :id="ship.code" v-model="selectedShip"
                                                                   :value="ship.code" type="checkbox"/>
                                                            <label class="cursor-pointer" :for="ship.code">{{ ship.name }}</label>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                              <div class="bg-white sticky bottom-0 mt-2">
                                <button class="bg-sc-orange text-white p-2 w-full mb-2 font-bold text-lg"
                                        x-on:click="$dispatch('close-search-ship'); $dispatch('open-search-main')"
                                        v-on:click="updateSearch">
                                    {{$t('Confirm', langmin)}}
                                </button>
                              </div>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    </div>
    <div class="bg-gray-100 text-darker-blue">
        <div class="fixed inset-0 z-30" x-data="{ open: false }" x-init="
                $watch('open', value => {
                  if (value === true) { document.body.classList.add('overflow-hidden') }
                  else { document.body.classList.remove('overflow-hidden') }
                });" x-on:close-search-country.window="open = false"
             x-on:keydown.window.escape="open = false"
             x-on:open-search-country.window="open = true"
             x-show="open">
            <div class="absolute inset-0">
                <div aria-hidden="true" class="absolute inset-0 bg-gray-500 bg-opacity-75 transition-opacity"
                     x-on:click="$dispatch('close-search-country')" x-transition:enter="ease-in-out duration-500"
                     x-transition:enter-end="opacity-100" x-transition:enter-start="opacity-0"
                     x-transition:leave="ease-in-out duration-500" x-transition:leave-end="opacity-0"
                     x-transition:leave-start="opacity-100"></div>
                <section aria-labelledby="slide-over-heading" class="absolute inset-y-0 right-0 max-w-full flex">
                    <div class="w-screen max-w-md"
                         x-description="Slide-over panel, show/hide based on slide-over state." x-show="open"
                         x-transition:enter="transform transition ease-in-out duration-500 sm:duration-700"
                         x-transition:enter-end="translate-x-0" x-transition:enter-start="translate-x-full"
                         x-transition:leave="transform transition ease-in-out duration-500 sm:duration-700"
                         x-transition:leave-end="translate-x-full" x-transition:leave-start="translate-x-0">
                        <div
                            class="h-full flex flex-col pt-6 bg-white shadow-xl overflow-auto content-start px-8 relative">
                            <div class="relative w-full">
                                <div class="ml-3 h-7 absolute right-6">
                                    <button class="bg-white rounded-md text-black-400 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                                            x-on:click="open = false" v-on:click="search()">
                                        <span class="sr-only">Close panel</span>
                                        <svg aria-hidden="true" class="h-6 w-6" fill="none"
                                             stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M6 18L18 6M6 6l12 12" stroke-linecap="round" stroke-linejoin="round"
                                                  stroke-width="2"></path>
                                        </svg>
                                    </button>
                                </div>
                                <div class="mt-4 mb-3 text-xl lg:text-4xl">
                                    {{$t('country', langmin)}}
                                </div>
                                <p class="mb-3 text-base">
                                    {{$t('choose_country', langmin)}}
                                </p>
                                <div class="space-y-8">
                                  <div class="grid grid-cols-2 gap-4">
                                    <div v-for="country in myCountries">
                                      <div class="h-full">
                                        <div class="flex space-x-2 h-full items-center justify-content-center">
                                          <input :id="country ? country.id : ''" v-model="selectedCountries"
                                                 :value="country ? country.id : ''" type="checkbox"/>
                                          <label class="cursor-pointer" :for="country ? country.id : 'country' ">
                                              {{ country ? (lang === 'fr' ? country.name : country['name_' + lang]) : '' }}
                                          </label>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              <div class="bg-white sticky bottom-0">
                                <button class="bg-sc-orange text-white p-2 w-full mb-2 font-bold text-lg"
                                        x-on:click="$dispatch('close-search-country'); $dispatch('open-search-main')"
                                        v-on:click="updateSearch">
                                    {{$t('Confirm', langmin)}}
                                </button>
                              </div>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    </div>
</template>

<script>
import moment from "moment";

export default {
    name: "SearchEngine",
    emits: ['updateResult', 'paginateResult', 'updatePort'],
    computed: {
        moment() {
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
            return moment;
        },
        getFourNextYearIncludeCurrent() {
            let currentYear = moment().year();
            let years = [];

            for (let i = 0; currentYear + i < currentYear + 4; i++) {
                years.push(currentYear + i);
            }

            return years;
        },
    },
    mounted() {
        this.vueOnScroll();
        if (this.triggerSearch) {
            this.updateSearch();
            this.search();
        }
    },
    props: {
        destinations: Array,
        ports: Array,
        companies: Array,
        ships: Array,
        duration: Array,
        date: Array,
        countries: Array,
        budgets: Array,
        companiestoselect: Array,
        destinationstoselect: Array,
        portstoselect: Array,
        shipstoselect: Array,
        datestoselect: Array,
        sorttoselect: String,
        countriestoselect: Array,
        lang: String,
        langmin: String,
        countcruises: Number,
    },
    data() {
        var currentLang = document.documentElement.lang;
        var triggerSearch = false;
        var selectedDestination = [];
        var selectedDate = [];
        var selectedPort = [];
        var selectedCompany = [];
        var selectedShip = [];
        var selectedCountries = [];
        var selectedDuration = null;
        var selectedPrice = "";
        var selectedSort = "top-" + currentLang;
        var queryString = window.location.search;
        queryString = queryString.replace(/\[[0-9]*\]/g, '');
        const urlParams = new URLSearchParams(queryString);

        if (this.countcruises === 0) {

          return {
            selectedDestination: selectedDestination,
            selectedDate: selectedDate,
            selectedPort: selectedPort,
            selectedCompany: selectedCompany,
            selectedShip: selectedShip,
            selectedCountries: selectedCountries,
            selectedDuration: selectedDuration,
            selectedPrice: selectedPrice,
            selectedSort: selectedSort,
            myPorts: this.ports,
            myCompanies: this.companies.filter(company => company.code !== '').sort((a, b) => a.name_+ this.lang.localeCompare(b.name_+ this.lang)),
            myShips: this.ships,
            myBudgets: this.budgets,
            myCountries: this.countries,
            myDestination: this.destinations,
            availableDuration: this.duration,
            availableDate: this.date,
            triggerSearch: true,
            emptySeoPage: true,
            loading: false,
            sorts: [
              {value: 'top-' + currentLang, text: 'relevance'},
              {value: 'price-asc', text:'cheapest'},
              {value: 'price-desc', text: 'expensive'},
              {value: 'itinerary.duration-asc', text: 'shortest'},
              {value: 'itinerary.duration-desc', text: 'longest'}
              // {value: 'departure-asc', text: 'closest_departure'},
              // {value: 'departure-desc', text: 'farthest_departure'},
            ],
          }
        }

      if (this.sorttoselect) {
        selectedSort = this.sorttoselect;
      } else {
        if (urlParams.has('sort')) {
          selectedSort = urlParams.get('sort');
        } else {
          selectedSort = 'top-' + document.documentElement.lang;
        }
      }

      if (urlParams.has('duration')) {
        selectedDuration = urlParams.get('duration');
      }

      if (urlParams.has('maxPrice')) {
        selectedPrice = parseInt(urlParams.get('maxPrice'));
      }

      if (this.companiestoselect) {
        for (var i = 0; i < this.companiestoselect.length; i++) {
          selectedCompany.push(this.companiestoselect[i]);
        }
      } else {
        if (urlParams.has('company')) {
          var paramCompany = urlParams.getAll('company');
          for (var i = 0; i < paramCompany.length; i++) {
            selectedCompany.push(paramCompany[i]);
            triggerSearch = true;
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
            triggerSearch = true;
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
            triggerSearch = true;
          }
        }
      }

      if (this.countriestoselect && Number.isInteger(this.countriestoselect)) {
        selectedCountries.push(this.countriestoselect);
      } else {
        if (urlParams.has('countries')) {
          var param = urlParams.getAll('countries');
          for (var i = 0; i < param.length; i++) {
            selectedCountries.push(param[i]);
            triggerSearch = true;
          }
        }
      }

      if (this.shipstoselect && this.shipstoselect.length > 0) {
        selectedShip.push(this.shipstoselect);
      } else {
        if (urlParams.has('ship')) {
          var paramShip = urlParams.getAll('ship');
          for (var i = 0; i < paramShip.length; i++) {
            selectedShip.push(paramShip[i]);
            triggerSearch = true;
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
            triggerSearch = true;
          }
        }
      }

        return {
            selectedDestination: selectedDestination,
            selectedDate: selectedDate,
            selectedPort: selectedPort,
            selectedCompany: selectedCompany,
            selectedShip: selectedShip,
            selectedCountries: selectedCountries,
            selectedDuration: selectedDuration,
            selectedPrice: selectedPrice,
            selectedSort: selectedSort,
            myPorts: this.ports,
            myCompanies: this.companies.filter(company => company.code !== '').sort((a, b) => a.name_+ this.lang.localeCompare(b.name_+ this.lang)),
            myShips: this.ships,
            myBudgets: this.budgets,
            myCountries: this.countries,
            myDestination: this.destinations,
            availableDuration: this.duration,
            availableDate: this.date,
            triggerSearch: triggerSearch,
            emptySeoPage: false,
            loading: false,
            sorts: [
                {value: 'top-' + currentLang, text: 'relevance'},
                {value: 'price-asc', text:'cheapest'},
                {value: 'price-desc', text: 'expensive'},
                {value: 'itinerary.duration-asc', text: 'shortest'},
                {value: 'itinerary.duration-desc', text: 'longest'},
                // {value: 'departure-asc', text: 'closest_departure'},
                // {value: 'departure-desc', text: 'farthest_departure'},
            ],
        }
    },
    methods: {
        textBudget(value) {
            switch (value) {
                case 1:
                    return this.$t('max_€500_per_person', this.langmin);
                case 2:
                    return this.$t('max_€750_per_person', this.langmin);
                case 3:
                    return this.$t('max_€1000_per_person', this.langmin);
                case 4:
                    return this.$t('max_€1200_per_person', this.langmin);
                case 5:
                    return this.$t('max_€2000_per_person', this.langmin);
                default:
                    return this.$t('More_than_€2000', this.langmin);
            }
        },
        isUnavailable(date) {
            return moment(date).diff(moment(), 'months') < 0 || !isEmpty(this.availableDate) && !this.availableDate.includes(date);
        },
        getDestinationByParentCode(parentCode) {
            let destinationsFiltered = this.myDestination;

            destinationsFiltered = this.myDestination.filter(destination => {

                return destination.code !== null && destination.code[0] === parentCode && destination.code.length === 2
            });

            return destinationsFiltered;
        },
        getShipsByCompanyCodeSorted(code) {
            const ships = this.getShipsByCompanyCode(code);
            return ships.sort((a, b) => a.name.localeCompare(b.name));
        },
        getTopPorts() {
            let filteredPorts = this.myPorts;

            filteredPorts = this.myPorts.filter(port => {
                return port.top === 1;
            });

            return filteredPorts;
        },
        getTopPortsSorted() {
            const topPorts = this.getTopPorts();
            return topPorts.sort((a, b) => {
              a = a.name ?? a['name_' + this.lang];
              b = b.name ?? b['name_' + this.lang];
              a = a.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
              b = b.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
              return a.localeCompare(b);
            });
        },
        getPortsWithoutTop() {
            let filteredPorts = this.myPorts;

            filteredPorts = this.myPorts.filter(port => {
                return port.top === 0 && port.code !== '';
            });

            return filteredPorts;
        },
        getPortsWithoutTopSorted() {
            const ports = this.getPortsWithoutTop();
            return ports.sort((a, b) => {
              a = a.name ?? a['name_' + this.lang];
              b = b.name ?? b['name_' + this.lang];
              a = a.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
              b = b.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
              return a.localeCompare(b);
            });
        },
        getShipsByCompanyCode(companyCode) {
            return this.myShips.filter(ship => {
                return ship.code.split('_')[0] === companyCode;
            });
        },
        getSelectedDestination() {
            for (var i = 0; i < this.selectedDestination.length; i++) {
                var code = this.selectedDestination[i];
                if (code) {
                    let destinationList = this.countcruises === 0 ? this.myDestination : this.destinations;
                    const selectedDestination = destinationList.find(destination => destination.code === code);
                    if (selectedDestination) {
                        return selectedDestination?.name ?? (selectedDestination['name_' + this.lang] ?? (selectedDestination['title_' + this.lang] ?? selectedDestination?.title));
                    }
                    return this.$t('Destinations', this.lang);
                }
            }
        },
        getSelectedCountry() {
          for (var i = 0; i < this.selectedCountries.length; i++) {
            var id = this.selectedCountries[i];
            if (id) {
              const selectedCountry = this.countries.find(country => country.id === id);

              if (selectedCountry) {
                return (this.lang === 'fr' ? selectedCountry.name : selectedCountry['name_' + this.lang]) ?? '';
              }
            }
          }
          return '';
        },
        getSelectedDate() {
            return moment(this.selectedDate[0], 'Y-MM').format('MMM Y');
        },
        getSelectedPort() {
            let firstPort = this.selectedPort[0];
            if (firstPort) {
                const selectedPort = this.myPorts.find(port => port.code === firstPort);
                if (selectedPort != null) {
                    return (selectedPort.name ?? selectedPort['name_' + this.lang]) ?? '';
                }
                return  this.$t('Departure_ports', this.lang);
            }
        },
        getSelectedCompany() {
            let firstCompany = this.selectedCompany[0];
            let companiesList = this.countcruises === 0 ? this.myCompanies : this.companies;
            if (firstCompany) {
                const selectedCompany = companiesList.find(company => company.code === firstCompany);
                let tSelectedCompany = typeof selectedCompany['name_' + this.lang];
                return tSelectedCompany !== 'undefined' ? selectedCompany['name_' + this.lang] : (selectedCompany?.name ?? '');
            }
        },
        getSelectedShip() {
            let firstShip = this.selectedShip[0];

            if (firstShip) {
                const selectedShip = this.myShips.find(ship => ship.code === firstShip);

                return (selectedShip?.name ?? selectedShip?.['name_' + this.lang]) ?? '';
            }
        },
        getSelectedDuration() {
            if (this.selectedDuration === "1-6") {
                return this.$t('1-6-days', this.langmin);
            } else if (this.selectedDuration === "7-8") {
                return this.$t('7-8-days', this.langmin);
            } else if (this.selectedDuration === "9-12") {
                return this.$t('9-12-days', this.langmin);
            } else if (this.selectedDuration === "13-90") {
                return this.$t('13-90-days', this.langmin);
            } else if (this.selectedDuration === "91-999") {
                return this.$t('90-days', this.langmin);
            }
        },
        runPaginate() {
            document.querySelectorAll('.load-btn').forEach(loadBtn => {
                loadBtn.classList.remove('hidden');
            });
        },
        stopPaginate() {
            document.querySelectorAll('.load-btn').forEach(loadBtn => {
                loadBtn.classList.add('hidden');
            });
        },
        search(page = 1) {
            let parameters = {
                page: page
            };
            if (!isEmpty(this.selectedDestination)) {
                parameters.destinations = this.selectedDestination.join()
            }
            if (!isEmpty(this.selectedDate)) {
                parameters.dates = this.selectedDate.join()
            }
            if (!isEmpty(this.selectedPort)) {
                parameters.ports = this.selectedPort.join()
            }
            if (!isEmpty(this.selectedCompany)) {
                parameters.companies = this.selectedCompany.join();
            }
            if (!isEmpty(this.selectedCountries)) {
                parameters.countries = this.selectedCountries.join()
            }
            if (!isEmpty(this.selectedShip)) {
                parameters.ships = this.selectedShip.join()
            }
            if (this.selectedDuration) {
                parameters.duration = this.selectedDuration
            }
            if (this.selectedPrice > 0) {
                let maxPrice = 0;

                switch (this.selectedPrice) {
                    case 1:
                        maxPrice = 500;
                        break;
                    case 2:
                        maxPrice = 750;
                        break;
                    case 3:
                        maxPrice = 1000;
                        break;
                    case 4:
                        maxPrice = 1200;
                        break;
                    case 5:
                        maxPrice = 2000;
                        break;
                    default:
                        maxPrice = 999999;
                        break;
                }
                parameters.maxPrice = maxPrice;
            }
            if (this.selectedSort != "") {
                parameters.sort = this.selectedSort
            }

            this.$emit('toggleVisible');

            this.runPaginate();
            axios('/api/search', {
                params: parameters
            }).then((res) => {
                if (page === 1) {
                    if (res.data == [] || res.data.countCruises === 0) {
                        parameters = {
                            page: 1
                        };
                        axios('/api/search', {
                            params: parameters
                        }).then((res) => {
                            res.data['countCruises'] = 0;
                            this.$emit('updateResult', res.data);
                        });
                    } else {
                        if (this.emptySeoPage) {
                            res.data['emptySeoPageCountSearchedCruises'] = res.data.countCruises ?? 0;
                            res.data['countCruises'] = 0;
                        }
                        this.$emit('updateResult', res.data);
                    }
                } else {
                    if (this.emptySeoPage) {
                        res.data['countCruises'] = 0;
                    }
                    this.$emit('paginateResult', res.data.cruises);
                }
                if (this.selectedDate) {
                    this.$emit('filterDate', this.selectedDate);
                }
                let seoResultsWrapper = document.getElementById('seo-results');
                if (seoResultsWrapper) {
                    seoResultsWrapper.remove();
                    document.getElementById('seo-result__title').remove();
                    document.getElementById('seo-result__results')?.remove();
                    document.getElementById('seo-result__load-more')?.remove();
                    document.getElementById('seo-content__wrapper')?.remove();
                    document.getElementById('seo-result--ship')?.remove();
                    this.$emit('enableSearch');
                }
                this.$emit('toggleVisible');
            }).finally(() => {
                this.stopPaginate();
            })
        },
        resetFilters() {
            this.selectedDestination = [];
            this.selectedDate = [];
            this.selectedPort = [];
            this.selectedCompany = [];
            this.selectedShip = [];
            this.selectedCountries = [];
            this.selectedDuration = null;
            this.selectedPrice = '';
            this.selectedSort = "top-" + this.lang;
            this.myPorts = this.ports;
            this.myCompanies = this.companies;
            this.myShips = this.ships;
            this.myDestination = this.destinations;
            this.myCountries = this.countries;
            this.availableDuration = this.duration;
            this.myBudgets = this.budgets;
            this.availableDate = this.date;
        },
        updateSearch() {
            this.loading = true;
            let parameters = {};
            if (!isEmpty(this.selectedDestination)) {
                parameters.destinations = this.selectedDestination.join()
            }
            if (!isEmpty(this.selectedDate)) {
                parameters.dates = this.selectedDate.join()
            }
            if (!isEmpty(this.selectedPort)) {
                parameters.ports = this.selectedPort.join()
            }
            if (!isEmpty(this.selectedCompany)) {
                parameters.companies = this.selectedCompany.join();
            }
            if (!isEmpty(this.selectedShip)) {
                parameters.ships = this.selectedShip.join()
            }
            if (this.selectedDuration) {
                parameters.duration = this.selectedDuration
            }
            if (this.selectedCountries) {
                parameters.countries = this.selectedCountries.join()
            }
            if (this.selectedPrice > 0) {
                let maxPrice = 0;

                switch (this.selectedPrice) {
                    case 1:
                        maxPrice = 500;
                        break;
                    case 2:
                        maxPrice = 750;
                        break;
                    case 3:
                        maxPrice = 1000;
                        break;
                    case 4:
                        maxPrice = 1200;
                        break;
                    case 5:
                        maxPrice = 2000;
                        break;
                    default:
                        maxPrice = 999999;
                        break;
                }
                parameters.maxPrice = maxPrice;
            }

            axios('/api/search-engine', {
                params: parameters
            }).then((res) => {
                this.myPorts = res.data.ports;
                this.myCompanies = res.data.company;
                this.availableDate = res.data.departures;
                this.availableDuration = res.data.duration;
                this.myDestination = res.data.destination;
                this.myShips = res.data.ship;
                this.myBudgets = res.data.price;
                this.myCountries = res.data.countries;
            }).finally(() => {
                this.loading = false;
            });
        },
        isAvailableDuration(duration) {
            let interval = duration.split('-');
            let enabledDuration = [];

            if (!isEmpty(this.availableDuration)) {
                this.availableDuration.forEach((duration) => {
                    if (duration >= interval[0] && duration <= interval[1]) {
                        enabledDuration.push(duration);
                    }
                });
                return !isEmpty(enabledDuration);
            }
            return true;
        },
        vueOnScroll() {
            let prev = window.pageYOffset;
            const refs = this.$refs.headRef; // assign the reference in variable
            window.addEventListener("scroll", () => {
                let curr = window.pageYOffset;
                if (prev > curr) {
                    refs.classList.add("scrolled");
                    refs.classList.remove("scrollDown");
                } else {
                    refs.classList.add("scrollDown");
                    refs.classList.remove("scrolled");
                }
                if (curr === 0) {
                    refs.classList.remove("scrollDown");
                    refs.classList.remove("scrolled");
                }
                prev = curr;
            });
        },
    },
}
</script>

<style scoped>

</style>
