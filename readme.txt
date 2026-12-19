=== Electriconsejos Electric Car Savings Calculator ===
Contributors: xabiamu
Tags: electric car, ev, calculator, coche electrico, carro eletrico
Requires at least: 6.3
Tested up to: 7.2
Requires PHP: 7.4
Stable tag: 1.0.1
License: GPLv2 or later
License URI: https://www.gnu.org/licenses/gpl-2.0.html

Electric car vs gasoline savings calculator for your site, with the official fuel price of your country. Free, no sign-up.

== Description ==

Add a calculator to your site that answers the question everyone thinking about changing cars asks: **how much do I save with an electric car, and when do I recover what it costs extra?**

Your visitor enters how far they drive in a year, picks a model and how much they charge at home, and sees the cost per 100 km, the yearly spend and how many years it takes to pay back the price difference.

The calculator is made for sites in **Spain, Mexico, Uruguay, Portugal and Brazil**, and its interface is in Spanish and Portuguese.

* **Official fuel prices, updated every week.** Add it once and never touch it again.
* **Five countries**, each with its own currency, fuels and official sources: Spain, Mexico, Uruguay, Portugal and Brazil.
* **Hundreds of electric models** with their estimated real-world consumption. You can open it with a car already selected, for example on that vehicle's page.
* **Your color.** Pick the accent color to match your brand.
* **Lightweight.** A 4 kB script with no dependencies; the calculator only loads when the visitor reaches it.
* **Free**, with no sign-up, no ads and no cookies. Also for commercial sites: dealerships, used-car sellers, charging point installers, media and blogs.

= How to use it =

**Block.** In the editor, add the "Electric Car Calculator" block and choose the country, model and color in the sidebar.

**Shortcode.** Write `[electriconsejos_calculator]` where you want it to appear. Options, all of them optional:

* `country`: `es-es`, `es-mx`, `es-uy`, `pt-pt` or `pt-br`. If you leave it out, the language of your site is used.
* `model`: the car it opens with. It is the last part of the car's URL on electriconsejos.com: `byd-dolphin`.
* `color`: accent color in hex: `0a7d5a`.
* `credit`: `yes` to show the "Calculadora de Electriconsejos" link below it. Hidden by default.

Example: `[electriconsejos_calculator country="es-mx" model="byd-dolphin-mini" color="0a7d5a"]`

== External services ==

This plugin displays the calculator from [Electriconsejos](https://electriconsejos.com/), a free external service. The calculator does not run on your server: it is loaded in an `iframe` from `electriconsejos.com` every time a visitor reaches the part of the page where the block or the shortcode is. Without that connection there is no calculator, because the fuel prices and the car data are maintained there.

What is sent and when: when the `iframe` loads, the visitor's browser makes a request to `electriconsejos.com` that includes, like any web request, their IP address, their browser and the address of the page embedding it. What the visitor types into the calculator is computed in their browser and is not sent. The service sets no cookies.

The plugin sends nothing from your server and collects no data from your visitors.

* Service: [https://electriconsejos.com/](https://electriconsejos.com/)
* Terms of use: [https://electriconsejos.com/es-es/aviso-legal/](https://electriconsejos.com/es-es/aviso-legal/)
* Privacy policy: [https://electriconsejos.com/es-es/privacidad/](https://electriconsejos.com/es-es/privacidad/)

== Installation ==

1. Install the plugin from "Plugins → Add New" or upload the `electriconsejos-calculator` folder to `/wp-content/plugins/`.
2. Activate it in "Plugins".
3. Add the "Electric Car Calculator" block or the `[electriconsejos_calculator]` shortcode to any page.

There is nothing to configure.

== Frequently Asked Questions ==

= Is it really free? =

Yes, also for commercial sites. There is no paid version.

= Where do the prices come from? =

The fuel price is the official one for each country: Ministerio para la Transición Ecológica in Spain, CNE in Mexico, ANCAP in Uruguay, DGEG in Portugal and ANP in Brazil. It is updated every week. Every other figure is an estimate your visitor can change.

= Which language is the calculator in? =

Spanish for Spain, Mexico and Uruguay, and Portuguese for Portugal and Brazil. There is no English version of the calculator itself.

= Can I open it with a specific car? =

Yes. Set `model` to the last part of that car's URL on electriconsejos.com. For `https://electriconsejos.com/es-es/coches/byd-dolphin/` it is `byd-dolphin`.

= Does it slow down my site? =

Very little. The plugin adds a 4 kB script, loaded asynchronously only on pages that have the calculator, and the calculator itself is not downloaded until the visitor scrolls near it.

= Does it show a link to Electriconsejos? =

Only if you turn it on, with the block option or with `credit="yes"` in the shortcode. If you find the calculator useful, we appreciate it.

= Does it work with my theme or page builder? =

The calculator lives in an `iframe`, so your theme's styles do not affect it and it does not affect yours. It fills the width of its container and adjusts its own height.

== Screenshots ==

1. The calculator on a page: the visitor's figures on the left, the savings on the right.
2. The block in the editor, with country, model, color and credit link in the sidebar.

== Changelog ==

= 1.0.1 =
* First release: block and shortcode, five countries, model and color.
