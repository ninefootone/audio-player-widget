/**
 * Audio Player Widget — Plyr initialisation.
 *
 * Runs after DOM is ready. Targets all .apw-audio elements on the page
 * so multiple players on one page work independently.
 */
document.addEventListener( 'DOMContentLoaded', function () {
	const elements = document.querySelectorAll( '.apw-audio' );

	if ( ! elements.length || typeof Plyr === 'undefined' ) {
		return;
	}

	// Keep Plyr off cdn.plyr.io: by default it fetches its icon sprite from
	// there and injects it into the page, and points blankVideo there too.
	const defaults = { blankVideo: '' };
	if ( window.apwConfig && window.apwConfig.iconUrl ) {
		defaults.iconUrl = window.apwConfig.iconUrl;
	}

	elements.forEach( function ( el ) {
		new Plyr( el, defaults );
	} );
} );
