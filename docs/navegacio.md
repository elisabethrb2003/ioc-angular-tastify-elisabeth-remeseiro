# Arquitectura i navegació de Tastify

## 1. Mapa de carpetes

L'aplicació segueix una estructura modular que separa les responsabilitats segons la funció de cada element.

src/app/
├── adapters/
│   └── recipe.adapter.ts
├── components/
│   ├── recipe-card/
│   ├── recipe-category/
│   ├── recipe-filter/
│   └── recipe-list/
├── config/
│   └── api.config.ts
├── data/
│   └── recipes.mock.ts
├── guards/
│   └── auth.guard.ts
├── models/
│   ├── api-recipe.model.ts
│   └── recipe.model.ts
├── pages/
│   ├── dashboard/
│   ├── help/
│   │   ├── help.component.ts
│   │   └── help.routes.ts
│   ├── login/
│   ├── recipe-catalog/
│   └── recipe-detail/
├── services/
│   ├── auth.service.ts
│   └── recipe.service.ts
├── shared/
├── validators/
│   └── recipe-search.validator.ts
├── app.component.ts
├── app.config.ts
└── app.routes.ts

## 2. Responsabilitats de cada carpeta

- **adapters:** transformen i adapten les dades rebudes de l'API al model utilitzat per l'aplicació.
- **components:** contenen components reutilitzables, com les targetes de receptes, els filtres i les llistes.
- **config:** centralitza la configuració de l'API.
- **data:** conté dades de prova.
- **guards:** protegeixen les rutes segons l'estat d'autenticació.
- **models:** defineixen les estructures i els tipus de dades.
- **pages:** contenen les pàgines principals de l'aplicació.
- **services:** gestionen la comunicació amb l'API i l'estat d'autenticació.
- **shared:** carpeta reservada per a elements compartits.
- **validators:** conté validadors personalitzats.

## 3. Decisions d'arquitectura i navegació

Les rutes principals es defineixen a `app.routes.ts`. La configuració global del router es troba a `app.config.ts`.

La secció Ajuda està separada en un fitxer propi (`pages/help/help.routes.ts`) i es carrega mitjançant `loadChildren`, aplicant lazy loading.

També s'ha configurat `withPreloading(PreloadAllModules)` per permetre que Angular precarregui les seccions lazy després de la càrrega inicial.

Aquesta organització facilita el manteniment, la reutilització de components i la separació de responsabilitats entre les diferents parts de l'aplicació.