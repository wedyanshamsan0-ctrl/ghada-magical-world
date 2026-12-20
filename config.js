window.GHADA_CONFIG = {
    url: "https://merxmqfkievtayybmnks.supabase.co",
    publishableKey: "sb_publishable_pvqY5DBXWpoRYE7TLTJRvw_gHoFJ1bs",
    portrait: ""
};

window.ghadaClient = () => {
    const c = window.GHADA_CONFIG;

    if (!c.url || !c.publishableKey.startsWith("sb_publishable_")) {
        return null;
    }

    if (!window.supabase) {
        throw new Error("Connection library unavailable.");
    }

    return window.supabase.createClient(
        c.url,
        c.publishableKey
    );
};

const portrait = document.getElementById("portrait");

if (portrait && window.GHADA_CONFIG.portrait) {
    portrait.addEventListener("load", () => {
        portrait.hidden = false;
    });

    portrait.src = window.GHADA_CONFIG.portrait;
}