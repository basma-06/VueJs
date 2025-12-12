<!doctype html>
<html lang="{{ app()->getLocale() }}">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>{{ \App\Services\SeoService::getSeoInformartionForPage()['title'] }}</title>
    <meta name="description" content="{{ \App\Services\SeoService::getSeoInformartionForPage()['description'] }}"/>
    <link rel="icon" href="https://www.site.com/img/favicon.ico">
    <link rel="canonical" href="{{ URL::current() }}">
    <link rel="alternate" href="https://www.sites.com/" hreflang="fr">
    <link rel="alternate" href="https://www.site.com/" hreflang="es">
    @include('common.google-tag')
    @vite(['resources/css/app.css', 'resources/js/app.js', 'resources/js/home-search.js'])
</head>
<body>
<div>
    <x-menu />
    <x-home.header-reassurance />
    <x-home.slider :sliders="$sliders" />
    <div class="space-y-20 base">
        <div class="space-y-4 text-dark-blue text-center">
            <h1 class="font-bold text-2xl md:text-3xl lg:text-4xl mt-4">
                {{ __('home.h1_title') }}
            </h1>
            <p>
                {{ __('home.book_your_cruise_at_an_unbeatable_price') }}
            </p>
        </div>
        <x-home.promoted-cruise-tab :promoted_cruises="$promoted_cruises" />
        <x-home.discover />
        <x-home.companies :companies="$companies"/>
        @if (app()->getLocale() === 'fr')
            <x-home.vacations />
        @endif
        <x-home.about-us />
        <x-home.reassurances />
        <x-home.reviews :reviews="$reviews" />
        <x-home.not-to-miss />
        <x-home.blog :latestBlogPosts="$latestBlogPosts" />
        <x-home.faq :faq="$faq" :market="$market" />
    </div>
</div>
<script type="text/javascript">
    document.addEventListener('DOMContentLoaded', function () {
        initHomePage();
    })
</script>
<x-footer />
</body>
</html>
