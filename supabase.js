const { createServerClient } = require("@supabase/ssr");

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SECRET_KEY;

if (!supabaseUrl || !supabaseKey) {
    throw new Error("SUPABASE_URL and SUPABASE_SECRET_KEY must be configured.");
}

function createClient({ req, res }) {
    if (!req || !res) {
        throw new Error("A request and response are required to create the Supabase client.");
    }

    return createServerClient(supabaseUrl, supabaseKey, {
        cookies: {
            getAll() {
                return (req.headers.cookie || "")
                    .split(";")
                    .map((cookie) => cookie.trim())
                    .filter((cookie) => cookie.includes("="))
                    .map((cookie) => {
                        const separator = cookie.indexOf("=");
                        return {
                            name: decodeURIComponent(cookie.slice(0, separator)),
                            value: decodeURIComponent(cookie.slice(separator + 1))
                        };
                    });
            },
            setAll(cookiesToSet) {
                cookiesToSet.forEach(({ name, value, options }) => {
                    const expressOptions = { ...options };
                    if (Number.isFinite(expressOptions.maxAge)) {
                        expressOptions.maxAge *= 1000;
                    }
                    res.cookie(name, value, expressOptions);
                });
            }
        }
    });
}

module.exports = createClient;
