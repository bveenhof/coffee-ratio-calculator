# button-component



<!-- Auto Generated Below -->


## Properties

| Property    | Attribute    | Description | Type                              | Default     |
| ----------- | ------------ | ----------- | --------------------------------- | ----------- |
| `ariaLabel` | `aria-label` |             | `string`                          | `undefined` |
| `disabled`  | `disabled`   |             | `boolean`                         | `false`     |
| `isRound`   | `is-round`   |             | `boolean`                         | `false`     |
| `text`      | `text`       |             | `string`                          | `''`        |
| `type`      | `type`       |             | `"button" \| "reset" \| "submit"` | `'button'`  |


## Events

| Event         | Description | Type                      |
| ------------- | ----------- | ------------------------- |
| `buttonClick` |             | `CustomEvent<MouseEvent>` |


## Dependencies

### Used by

 - [coffee-calculator](../coffee-calculator)
 - [modal-component](../modal)

### Graph
```mermaid
graph TD;
  coffee-calculator --> button-component
  modal-component --> button-component
  style button-component fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
