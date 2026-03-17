import { type RouteConfig, index, layout, route } from "@react-router/dev/routes";

export default [
    index("routes/mainpage.jsx"),
    layout("routes/layout.jsx", [
        route("/martinPage", "routes/martinPage.jsx"),
        route("/egorKostenko", "routes/egorKostenkoPage.jsx"),
        // route("/:category", "routes/subCatPage.jsx"),
        // route("/:category/:slug", "routes/anypage.jsx")
    ]),
] satisfies RouteConfig;