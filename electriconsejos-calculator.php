<?php
/**
 * Plugin Name:       Electriconsejos Electric Car Savings Calculator
 * Plugin URI:        https://electriconsejos.com/es-es/herramientas/calculadora-coche-electrico-para-tu-web/
 * Description:       Adds an electric car vs gasoline savings calculator to your site, with the official fuel price of your country. Block and shortcode.
 * Version:           1.0.1
 * Requires at least: 6.3
 * Requires PHP:      7.4
 * Author:            Electriconsejos
 * Author URI:        https://electriconsejos.com/
 * License:           GPL-2.0-or-later
 * License URI:       https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain:       electriconsejos-calculator
 *
 * @package ElectriconsejosCalculator
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

define( 'ELECTRICONSEJOS_CALC_VERSION', '1.0.1' );

/**
 * Editions of the service: country, calculator page and text of the credit link.
 *
 * @return array<string, array{country: string, path: string, credit: string}>
 */
function electriconsejos_calc_editions() {
	return array(
		'es-es' => array(
			'country' => 'España',
			'path'    => 'herramientas/calculadora-coche-electrico-vs-gasolina',
			'credit'  => 'Calculadora de Electriconsejos',
		),
		'es-mx' => array(
			'country' => 'México',
			'path'    => 'herramientas/calculadora-auto-electrico-vs-gasolina',
			'credit'  => 'Calculadora de Electriconsejos',
		),
		'es-uy' => array(
			'country' => 'Uruguay',
			'path'    => 'herramientas/calculadora-auto-electrico-vs-nafta',
			'credit'  => 'Calculadora de Electriconsejos',
		),
		'pt-pt' => array(
			'country' => 'Portugal',
			'path'    => 'ferramentas/calculadora-carro-eletrico-vs-gasolina',
			'credit'  => 'Calculadora da Electriconsejos',
		),
		'pt-br' => array(
			'country' => 'Brasil',
			'path'    => 'ferramentas/calculadora-carro-eletrico-vs-gasolina',
			'credit'  => 'Calculadora da Electriconsejos',
		),
	);
}

/**
 * Edition for the site language: the exact one, the Portuguese one, or Spain's.
 *
 * @return string
 */
function electriconsejos_calc_default_edition() {
	$locale = strtolower( str_replace( '_', '-', get_locale() ) );
	if ( array_key_exists( $locale, electriconsejos_calc_editions() ) ) {
		return $locale;
	}
	return 0 === strpos( $locale, 'pt' ) ? 'pt-pt' : 'es-es';
}

/**
 * Calculator HTML. Used by the shortcode and the block.
 *
 * @param array<string, mixed>|string $atts Attributes: country, model, color and credit.
 * @return string
 */
function electriconsejos_calc_render( $atts ) {
	$atts = shortcode_atts(
		array(
			'country' => '',
			'model'   => '',
			'color'   => '',
			'credit'  => 'no',
		),
		$atts,
		'electriconsejos_calculator'
	);

	$editions = electriconsejos_calc_editions();
	$edition  = strtolower( (string) $atts['country'] );
	if ( ! array_key_exists( $edition, $editions ) ) {
		$edition = electriconsejos_calc_default_edition();
	}
	$model  = sanitize_title( (string) $atts['model'] );
	$color  = strtolower( ltrim( (string) $atts['color'], '#' ) );
	$credit = in_array( strtolower( (string) $atts['credit'] ), array( 'yes', 'true', '1' ), true );

	wp_enqueue_script( 'electriconsejos-calculator' );

	$html = '<electriconsejos-calculator lang="' . esc_attr( $edition ) . '"';
	if ( '' !== $model ) {
		$html .= ' model="' . esc_attr( $model ) . '"';
	}
	if ( preg_match( '/^[0-9a-f]{6}$/', $color ) ) {
		$html .= ' color="' . esc_attr( $color ) . '"';
	}
	$html .= '>';
	// The credit link is only printed when the site admin turns it on.
	if ( $credit ) {
		$url   = 'https://electriconsejos.com/' . $edition . '/' . $editions[ $edition ]['path'] . '/';
		$html .= '<a href="' . esc_url( $url ) . '">' . esc_html( $editions[ $edition ]['credit'] ) . '</a>';
	}
	return $html . '</electriconsejos-calculator>';
}

/**
 * Block render: maps its attributes to the shortcode ones.
 *
 * @param array<string, mixed> $attributes Block attributes.
 * @return string
 */
function electriconsejos_calc_render_block( $attributes ) {
	$html = electriconsejos_calc_render(
		array(
			'country' => isset( $attributes['edition'] ) ? $attributes['edition'] : '',
			'model'   => isset( $attributes['model'] ) ? $attributes['model'] : '',
			'color'   => isset( $attributes['color'] ) ? $attributes['color'] : '',
			'credit'  => empty( $attributes['credit'] ) ? 'no' : 'yes',
		)
	);
	return '<div ' . get_block_wrapper_attributes() . '>' . $html . '</div>';
}

/**
 * Registers the web component script, the block and the shortcode.
 */
function electriconsejos_calc_init() {
	wp_register_script(
		'electriconsejos-calculator',
		plugins_url( 'assets/calculator.js', __FILE__ ),
		array(),
		ELECTRICONSEJOS_CALC_VERSION,
		array(
			'strategy'  => 'async',
			'in_footer' => true,
		)
	);
	register_block_type( __DIR__ . '/block', array( 'render_callback' => 'electriconsejos_calc_render_block' ) );
	add_shortcode( 'electriconsejos_calculator', 'electriconsejos_calc_render' );
}
add_action( 'init', 'electriconsejos_calc_init' );
