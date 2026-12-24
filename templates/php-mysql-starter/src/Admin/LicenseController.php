<?php

declare(strict_types=1);

namespace MGD\Starter\Admin;

use MGD\Starter\Cms\MarkdownRenderer;
use MGD\Starter\Core\Auth\Role;
use MGD\Starter\Core\Http\Request;
use MGD\Starter\Core\Http\Response;
use MGD\Starter\Core\License\LicenseRepository;
use MGD\Starter\Core\View\Ui;
use MGD\Starter\Core\View\View;

/**
 * Einstellungen › Lizenz: Pflicht-Label, vollständiger Lizenztext, Integrität.
 */
final class LicenseController extends AdminController
{
    public function index(Request $request): Response
    {
        $user = $this->guard($request, Role::Moderator);

        $body = Ui::pageHeader('Lizenz', '', 'MGD-Lizenz – Nutzung und Pflicht-Label.')
            . $this->app->poweredBy()->render('license')
            . '<section class="card"><h2>Status</h2>' . $this->status() . '</section>'
            . '<section class="card prose license-text">' . $this->licenseHtml() . '</section>';

        return $this->page('Lizenz', $body, $user, '/admin/license');
    }

    private function status(): string
    {
        $licenses = $this->app->licenses();
        $violations = $this->app->licenseIntegrity()->violations();
        $integrity = $violations === []
            ? Ui::badge('unverändert', 'success')
            : Ui::badge('verändert: ' . implode(', ', $violations), 'danger');

        return '<dl class="meta-list"><dt>Domain</dt><dd><code>' . View::e($licenses->host() ?: '–') . '</code></dd>'
            . '<dt>Lizenzdateien</dt><dd>' . $integrity . '</dd></dl>';
    }

    private function licenseHtml(): string
    {
        $file = $this->app->pathOr('license_file', 'MGD-Lizenz.md');
        $markdown = is_file($file) ? (string) file_get_contents($file) : '';

        if ($markdown === '') {
            return Ui::notice('Lizenzdatei MGD-Lizenz.md fehlt. Das ist ein Lizenzverstoß.', 'danger');
        }

        return $this->app->sanitizer()->sanitize((new MarkdownRenderer())->render($markdown));
    }

    private function repository(): LicenseRepository
    {
        return new LicenseRepository($this->app->databases->core());
    }
}
