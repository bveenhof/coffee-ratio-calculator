# coffee-calculator



<!-- Auto Generated Below -->


## Properties

| Property  | Attribute | Description              | Type           | Default                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| --------- | --------- | ------------------------ | -------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `methods` | --        | Brew methods to display. | `BrewMethod[]` | `[   {     id: 'filter',     name: 'Filterkoffie',     grindSize: 'Gemiddeld',     amountPerCup: 250,     ratio: { coffee: 1, amount: 15 },     resultLabel: 'Water',     unit: 'ml',     waterTemperatureC: 94,   },   {     id: 'aeropress',     name: 'AeroPress',     grindSize: 'Middelfijn',     amountPerCup: 230,     ratio: { coffee: 1, amount: 14 },     resultLabel: 'Water',     unit: 'ml',     waterTemperatureC: 95,     note: 'Zet grotere hoeveelheden in meerdere batches als ze niet in je AeroPress passen.',   },   {     id: 'espresso',     name: 'Espresso',     grindSize: 'Fijn',     amountPerCup: 36,     ratio: { coffee: 1, amount: 2 },     resultLabel: 'Espresso-opbrengst',     unit: 'g',     waterTemperatureC: 93,     note: 'Eén kopje is een dubbele espresso. De hoeveelheid water die de machine gebruikt verschilt; de opbrengst is het gewicht van de espresso in je kopje.',   },   {     id: 'moka-pot',     name: 'Mokapot',     grindSize: 'Middelfijn tot fijn',     amountPerCup: 50,     ratio: { coffee: 1, amount: 10 },     resultLabel: 'Water',     unit: 'ml',     waterTemperatureC: 90,     note: 'Gebruik een mokapot met passende capaciteit: vul het filtermandje met koffie en het waterreservoir tot onder het veiligheidsventiel. De aangegeven hoeveelheden zijn een richtlijn.',   }, ]` |


## Dependencies

### Depends on

- [button-component](../button)
- [modal-component](../modal)
- [brew-suggestions](../modals/brew-suggestions)

### Graph
```mermaid
graph TD;
  coffee-calculator --> button-component
  coffee-calculator --> modal-component
  coffee-calculator --> brew-suggestions
  modal-component --> button-component
  style coffee-calculator fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
