<?php

declare(strict_types=1);

namespace MGD\Starter\Core\License;

use Throwable;

/**
 * Beantwortet: Ist ein Modul lizenziert? Das Label ist immer Pflicht (es gibt keine Whitelabel-Lizenz).
 */
final class LicenseService
{
    public function __construct(
        private readonly LicenseRepository $repository,
        private readonly LicenseKey $keys,
        private readonly string $host,
    ) {
    }

    public static function hostFrom(string $baseUrl, string $requestHost): string
    {
        $host = (string) (parse_url($baseUrl, PHP_URL_HOST) ?: '');

        if ($host === '') {
            $host = (string) preg_replace('/:\d+$/', '', $requestHost);
        }

        return strtolower($host);
    }

    public function host(): string
    {
        return $this->host;
    }

    /**
     * Prüft Signatur, Typ, Ablauf, Host und – bei Modulen – die Modul-ID.
     */
    public function validate(string $key, string $type, ?string $moduleId = null): ?LicenseGrant
    {
        $grant = $this->keys->parse($key);

        if ($grant === null || $grant->type !== $type || $grant->isExpired() || !$grant->coversHost($this->host)) {
            return null;
        }

        if ($type === LicenseGrant::TYPE_MODULE && $grant->moduleId !== $moduleId) {
            return null;
        }

        return $grant;
    }

    public function moduleGrant(string $moduleId): ?LicenseGrant
    {
        $key = $this->safeFind(LicenseGrant::TYPE_MODULE, $moduleId);

        return $key !== '' ? $this->validate($key, LicenseGrant::TYPE_MODULE, $moduleId) : null;
    }

    private function safeFind(string $kind, string $subject): string
    {
        try {
            return $this->repository->find($kind, $subject) ?? '';
        } catch (Throwable) {
            // Vor der Installation existiert die Tabelle noch nicht: dann gilt das Label.
            return '';
        }
    }
}
