<?php
/**
 * Plugin Name: Promocode Modal
 * Description: Adds a promo code validation modal that verifies codes via the Passtime API and redirects users to the appropriate RoR storefront.
 * Version: 1.0.0
 * Author: Valentin Briez-Banuls - I See U
 */

if (!defined('ABSPATH')) {
    exit;
}

class Promocode_Modal_Plugin
{
    const HANDLE = 'promocode-modal';

    public function __construct()
    {
        add_action('wp_enqueue_scripts', [$this, 'register_assets']);
        add_shortcode('promocode_modal', [$this, 'render_shortcode']);
    }

    public function register_assets(): void
    {
        $plugin_url = plugin_dir_url(__FILE__);
        wp_register_style(
            self::HANDLE,
            $plugin_url . 'css/promocode-modal.css',
            [],
            '1.0.0'
        );

        wp_register_script(
            self::HANDLE,
            $plugin_url . 'js/promocode-modal.js',
            [],
            '1.0.0',
            true
        );

        wp_localize_script(
            self::HANDLE,
            'PromocodeModalConfig',
            [
                'apiEndpoint' => 'https://api.passtime.dev/v3/promocodes/lookup',
            ]
        );
    }

    public function render_shortcode(): string
    {
        wp_enqueue_style(self::HANDLE);
        wp_enqueue_script(self::HANDLE);

        ob_start();
        ?>
        <div class="promocode-modal__backdrop" data-promocode-backdrop>
            <div class="promocode-modal" role="dialog" aria-modal="true" aria-labelledby="promocode-modal-title" tabindex="-1" data-promocode-modal>
                <button type="button" class="promocode-modal__close" aria-label="Fermer" data-promocode-close>
                    ×
                </button>
                <div class="promocode-modal__body">
                    <h2 id="promocode-modal-title">Vous avez un code promo ?</h2>
                    <p class="promocode-modal__subtitle">Renseignez votre code pour accéder aux offres réservées à votre secteur.</p>

                    <div class="promocode-modal__error d-none" role="alert" data-promocode-error></div>

                    <form class="promocode-modal__form" data-promocode-form>
                        <label class="promocode-modal__label" for="promocode-input">
                            Code promo
                        </label>
                        <div class="promocode-modal__input-group">
                            <input id="promocode-input" class="promocode-modal__input" type="text" name="promocode" autocomplete="off" placeholder="SAISIR MON CODE" data-required-message="Veuillez saisir un code promo." data-promocode-input>
                            <button type="submit" class="promocode-modal__submit" data-promocode-submit data-loading-text="Vérification…" data-not-found-message="Ce code promo n'existe pas ou n'est plus valide." data-generic-error="Une erreur est survenue, merci de réessayer.">
                                Valider
                            </button>
                        </div>
                    </form>

                    <form class="promocode-modal__area-form d-none" data-promocode-area-form>
                        <p class="promocode-modal__selection">
                            Code sélectionné :
                            <strong data-promocode-selected-code></strong>
                        </p>
                        <label class="promocode-modal__label" for="promocode-area-select">
                            Choisissez la zone concernée
                        </label>
                        <select id="promocode-area-select" class="promocode-modal__select" data-promocode-area-select></select>
                        <button type="submit" class="promocode-modal__submit mt-3" data-promocode-area-submit>
                            Continuer
                        </button>
                    </form>
                </div>
            </div>
        </div>
        <button type="button" class="promocode-modal__open" data-promocode-open>J'ai un code promo</button>
        <?php
        return (string) ob_get_clean();
    }
}

new Promocode_Modal_Plugin();
