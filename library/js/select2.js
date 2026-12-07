( function( $ ) {

	// Enable strict mode
	'use strict';

	// Define global HUI object if it doesn't exist.
	if ( 'object' !== typeof window.HUI ) {
		window.HUI = {};
	}

	HUI.select2 = function( scope, dropdownParent ) {

		if ( ! scope ) {
			return;
		}

		const roots = $( scope );
		const containers = roots.filter( '.hustle-ui' ).add( roots.find( '.hustle-ui' ) );

		if ( ! containers.length ) {
			return;
		}

		const resolveDropdownParent = function( candidate, fallback ) {
			if ( candidate && candidate.jquery ) {
				return candidate;
			}
			if ( candidate && 1 === candidate.nodeType ) {
				return $( candidate );
			}
			if ( fallback && fallback.jquery ) {
				return fallback;
			}
			if ( fallback && 1 === fallback.nodeType ) {
				return $( fallback );
			}
			return $( document.body );
		};

		containers.each( function() {

			const container = $( this );
			const moduleId = container.data( 'id' );
			const elements = container.find( 'select.hustle-select2' );
			const safeDropdownParent = resolveDropdownParent( dropdownParent, container );

			elements.each( function() {

				const element = $( this );

				element.removeAttr( 'data-dropdown-parent' );
				element.removeData( 'dropdownParent' );

				element.HUIselect2({
					dir: ( true === element.data( 'rtl-support' ) ) ? 'rtl' : 'ltr',
					language: ( '' !== element.data( 'language' ) ) ? element.data( 'language' ) : 'en',
					placeholder: ( '' !== element.data( 'placeholder' ) ) ? element.data( 'placeholder' ) : null,
					dropdownCssClass: 'hustle-module-' + moduleId + ' hustle-dropdown',
					dropdownParent: safeDropdownParent,
					minimumResultsForSearch: Infinity
				});
			});
		});
	};

}( jQuery ) );
