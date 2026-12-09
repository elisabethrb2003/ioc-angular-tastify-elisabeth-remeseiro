# Tastify

## Autor/a

Elisabeth Remeseiro

## Descripció

Tastify és una aplicació web de receptes de cuina desenvolupada amb Angular. El projecte està pensat per descobrir, consultar i organitzar receptes de manera senzilla.

## Versions utilitzades

- Node.js: 24.21.0
- npm: 11.19.0
- Angular CLI: 22.2.0
- Angular: 22.2.0
- Git: 2.34.1
- TypeScript: 6.0.3
- SCSS per als estils

## Com crear i executar el projecte

Per crear el projecte des de zero:

```bash
ng new ioc-angular-tastify-elisabeth-remeseiro --routing --style=scss --ssr=false --standalone --file-name-style-guide=2016 --skip-git --package-manager=npm
```

Per instal·lar les dependències:

```bash
npm install
```

Per executar l'aplicació en mode desenvolupament:

```bash
ng serve
```

Després, obrir al navegador:

```text
http://localhost:4200
```

## Estat de l'EAC1

L'EAC1 està completada. El projecte Angular està configurat, personalitzat i publicat a GitHub. La branca de treball `ra1-setup` conté la preparació inicial del projecte, l'estructura base i la personalització inicial de la interfície.

També s'ha comprovat el funcionament del hot reload durant l'execució en mode desenvolupament.

## Enllaç del repositori

https://github.com/elisabethrb2003/ioc-angular-tastify-elisabeth-remeseiro

## Estat de l'EAC2

L'EAC2 incorpora els components necessaris per consultar i filtrar receptes a Tastify.

### Branca de treball

`ra2-components`

### Components creats

- `RecipeListComponent`: mostra el llistat de receptes.
- `RecipeCardComponent`: mostra cada recepta individualment.
- `RecipeCategoryComponent`: representa la categoria d'una recepta.
- `RecipeFilterComponent`: permet cercar i filtrar receptes.

### Model i dades

- Model `Recipe` definit a `src/app/models/recipe.model.ts`.
- Dades de prova definides a `src/app/data/recipes.mock.ts`.

### Funcionalitats implementades

- Cerca de receptes per text.
- Filtratge per categoria.
- Validació del formulari.
- Comptador de resultats.
- Visualització del detall d'una recepta.
- Missatge quan no hi ha resultats.

### Accessibilitat i disseny responsive

- Enllaç per saltar directament al contingut principal.
- Indicadors visuals de focus per a la navegació amb teclat.
- Etiquetes associades als camps del formulari.
- Ús de `role="status"`, `aria-live` i `role="alert"`.
- Disseny adaptable a pantalles de diferents amplades.

## Estat de l'EAC3

L'EAC3 incorpora la comunicació amb una API local mitjançant serveis HTTP.

### Branca de treball

`ra3-serveis`

### API local

- Servidor desenvolupat amb `json-server`.
- Fitxer de dades: `api/db.json`.
- Endpoint principal: `http://localhost:3000/recipes`.
- Comanda per iniciar l'API: `npm run api`.

### Serveis i models

- `RecipeService`: gestiona les peticions HTTP GET i POST.
- `ApiRecipe`: representa les dades rebudes de l'API.
- `Recipe`: representa el model intern de l'aplicació.
- `adaptRecipe()`: adapta i normalitza les dades de l'API.
- Estats de càrrega, error i èxit mitjançant signals.
- Cerca reactiva amb `debounceTime`, `distinctUntilChanged` i `switchMap`.

### Formularis i validacions de l'EAC3

L'EAC3 incorpora un formulari reactiu per cercar i filtrar receptes.

- Ús de `ReactiveFormsModule`.
- Cerca per text i filtratge per categoria.
- Validació síncrona amb `Validators.minLength(3)`.
- Validació asíncrona amb `recipeSearchValidator`.
- Comprovació de resultats a través de `RecipeService`.
- Missatges d'error i estat de comprovació.
- Botó per netejar la cerca.
- Historial de cerques amb `localStorage`.
- Recuperació de cerques anteriors i control d'errors amb `try/catch`.

## Estat de l'EAC4

L'EAC4 incorpora la navegació avançada, les rutes parametritzades, l'autenticació simulada i les optimitzacions de rendiment.

### Branca de treball

`ra4-navegacio`

### Mapa de rutes

| Ruta | Component o secció | Tipus |
|---|---|---|
| `/recipes` | RecipeCatalogComponent | Catàleg |
| `/recipes/:id` | RecipeDetailComponent | Detall amb paràmetre |
| `/login` | LoginComponent | Inici de sessió |
| `/dashboard` | DashboardComponent | Ruta protegida |
| `/help` | HelpComponent | Càrrega lazy |
| `**` | Redirecció a `/recipes` | Ruta comodí |

La navegació principal permet accedir al catàleg, iniciar sessió, consultar l'espai personal i obrir l'apartat d'ajuda.

També s'hi ha implementat un indicador de navegació o breadcrumb i la identificació de la ruta activa.

### Paràmetres de ruta i queryParams

- `ActivatedRoute` permet llegir l'identificador de la recepta.
- La ruta `/recipes/:id` mostra el detall de la recepta seleccionada.
- Els queryParams permeten seleccionar pestanyes del detall: `detall`, `ingredients` i `preparacio`.
- Els paràmetres `search` i `category` conserven la cerca i els filtres a la URL.
- `Router.navigate()` permet fer navegació programàtica.

### Autenticació i protecció de rutes

- `AuthService` gestiona l'estat d'autenticació mitjançant Angular Signals.
- `authGuard` protegeix la ruta `/dashboard`.
- Si l'usuari no està autenticat, es redirigeix a `/login` amb el paràmetre `returnUrl`.
- Després d'iniciar sessió correctament, es recupera la ruta que s'havia sol·licitat.

Credencials de demostració:

- Usuari: `tastify`
- Contrasenya: `tastify123`

### Lazy loading i preloading

- L'apartat d'ajuda es carrega mitjançant `loadChildren`.
- Les rutes de l'apartat d'ajuda estan definides a `src/app/pages/help/help.routes.ts`.
- S'ha configurat `PreloadAllModules` amb `withPreloading()` a `app.config.ts`.
- La configuració permet carregar anticipadament els mòduls lazy després de la càrrega inicial.

### Estructura i arquitectura

- `pages/`: pàgines principals de l'aplicació.
- `components/`: components reutilitzables.
- `services/`: serveis de dades i autenticació.
- `models/`: models de dades.
- `guards/`: protecció de rutes.
- `adapters/`: adaptació de dades de l'API.
- `config/`: configuració de l'API.
- `data/`: dades de prova.
- `validators/`: validacions personalitzades.

La documentació ampliada de l'arquitectura i la navegació es troba a `docs/navegacio.md`.

### Optimització del rendiment

- `ChangeDetectionStrategy.OnPush` està configurat a `RecipeListComponent` i `RecipeCardComponent`.
- S'ha incorporat Angular CDK Scrolling per virtualitzar la llista de receptes.
- La directiva `cdkVirtualFor` permet renderitzar els elements visibles de la llista.
- S'ha utilitzat `@defer (on interaction)` per diferir la càrrega del formulari de creació de receptes fins que l'usuari hi interactua.

### Compilació de producció

Per compilar el projecte:

```bash
ng build
```

Resultat de l'última compilació comprovada:

| Element | Mida |
|---|---:|
| Chunk inicial total | 403,15 kB |
| Transferència inicial estimada | 105,40 kB |
| Chunk lazy `help-routes` | 623 bytes |
| Temps de compilació | 2,904 segons |

La compilació s'ha completat correctament.

## Execució del projecte

Cal obrir dos terminals:

Terminal 1 — API:

```bash
npm run api
```

Terminal 2 — Angular:

```bash
ng serve
```

L'aplicació estarà disponible a `http://localhost:4200` i l'API a `http://localhost:3000/recipes`.

## Proves i compilació

Per executar les proves:

```bash
npm test
```

Per compilar el projecte:

```bash
npm run build
```

## Branca de lliurament actual

La branca final de treball de l'EAC4 és `ra4-navegacio`.