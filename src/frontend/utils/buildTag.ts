// Optional local build label, e.g. "upgrade by Yakisno".
// Read at build time from VITE_BUILD_TAG in a git-ignored .env file in the project root.
// Without that file nothing is shown, so the tracked source stays neutral.
export const BUILD_TAG: string = String(import.meta.env.VITE_BUILD_TAG || "").trim()

export function withBuildTag(name: string): string {
    return BUILD_TAG ? `${name} ${BUILD_TAG}` : name
}
