/**
 * Editor for the "Electric Car Calculator" block. No build step: it uses the packages
 * WordPress already exposes on `window.wp`. The public HTML is rendered by PHP (dynamic block).
 */
( function ( blocks, element, blockEditor, components, i18n ) {
	var el = element.createElement;
	var __ = i18n.__;

	var editions = [
		{ value: '', label: __( 'Based on the site language', 'electriconsejos-calculator' ) },
		{ value: 'es-es', label: __( 'Spain', 'electriconsejos-calculator' ) },
		{ value: 'es-mx', label: __( 'Mexico', 'electriconsejos-calculator' ) },
		{ value: 'es-uy', label: __( 'Uruguay', 'electriconsejos-calculator' ) },
		{ value: 'pt-pt', label: __( 'Portugal', 'electriconsejos-calculator' ) },
		{ value: 'pt-br', label: __( 'Brazil', 'electriconsejos-calculator' ) },
	];

	blocks.registerBlockType( 'electriconsejos/calculator', {
		edit: function ( props ) {
			var attributes = props.attributes;
			var set = function ( name ) {
				return function ( value ) {
					var change = {};
					change[ name ] = value || ( name === 'credit' ? false : '' );
					props.setAttributes( change );
				};
			};

			return el(
				element.Fragment,
				null,
				el(
					blockEditor.InspectorControls,
					null,
					el(
						components.PanelBody,
						{ title: __( 'Calculator', 'electriconsejos-calculator' ) },
						el( components.SelectControl, {
							label: __( 'Country', 'electriconsejos-calculator' ),
							help: __( 'Prices, currency and fuels change with it.', 'electriconsejos-calculator' ),
							value: attributes.edition,
							options: editions,
							onChange: set( 'edition' ),
						} ),
						el( components.TextControl, {
							label: __( 'Model', 'electriconsejos-calculator' ),
							help: __( 'Opens the calculator with a car already selected. It is the last part of the car\'s URL on electriconsejos.com: byd-dolphin.', 'electriconsejos-calculator' ),
							value: attributes.model,
							onChange: set( 'model' ),
						} ),
						el(
							components.BaseControl,
							{ id: 'electriconsejos-calc-color', label: __( 'Accent color', 'electriconsejos-calculator' ) },
							el( components.ColorPalette, {
								value: attributes.color,
								colors: [],
								clearable: true,
								onChange: set( 'color' ),
							} )
						),
						el( components.ToggleControl, {
							label: __( 'Show the Electriconsejos credit link', 'electriconsejos-calculator' ),
							help: __( 'Optional. It appears below the calculator and helps us keep it free.', 'electriconsejos-calculator' ),
							checked: attributes.credit,
							onChange: set( 'credit' ),
						} )
					)
				),
				el(
					'div',
					blockEditor.useBlockProps(),
					el( components.Placeholder, {
						icon: 'calculator',
						label: __( 'Electric Car Calculator', 'electriconsejos-calculator' ),
						instructions: __( 'The Electriconsejos calculator will be shown here. Choose the country, model and color in the sidebar.', 'electriconsejos-calculator' ),
					} )
				)
			);
		},
		save: function () {
			return null;
		},
	} );
} )( window.wp.blocks, window.wp.element, window.wp.blockEditor, window.wp.components, window.wp.i18n );
