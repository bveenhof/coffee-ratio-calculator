# modal-component



<!-- Auto Generated Below -->


## Properties

| Property     | Attribute     | Description | Type      | Default     |
| ------------ | ------------- | ----------- | --------- | ----------- |
| `modalTitle` | `modal-title` |             | `string`  | `undefined` |
| `open`       | `open`        |             | `boolean` | `false`     |


## Methods

### `handleCloseModal() => Promise<void>`



#### Returns

Type: `Promise<void>`



### `showModal() => Promise<void>`



#### Returns

Type: `Promise<void>`




## Slots

| Slot | Description      |
| ---- | ---------------- |
|      | The default slot |


## Dependencies

### Used by

 - [coffee-calculator](../coffee-calculator)

### Depends on

- [button-component](../button)

### Graph
```mermaid
graph TD;
  modal-component --> button-component
  coffee-calculator --> modal-component
  style modal-component fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
