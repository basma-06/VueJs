@extends('layouts.app-quote')

@section('content')
    @include('admin.message.success')
    <div class="content" id="app">
        @php
            $locale = strtoupper(app()->getLocale()) ?? 'FR';
        @endphp
        <calculate-quote-component
            ship-code="{{ $shipCode ?? '' }}"
            company-code="{{ $companyCode ?? ''}}"
            cruise-code="{{ $cruiseCode ?? '' }}"
            market="{{ $market ?? 'fr' }}"
            hostname="{!! env('APP_URL_' . $locale) !!}"
            itinerary-code="{{ $itineraryCode ?? '' }}"
        >
        </calculate-quote-component>
    </div>
@endsection
<script>
    import Quote from './components/CalculateQuote.vue';
    export default {
        components: { Quote },
    }
</script>
