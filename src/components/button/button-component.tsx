import { Component, Event, EventEmitter, h, Prop } from '@stencil/core';

@Component({
  tag: 'button-component',
  styleUrl: 'button-component.css',
  shadow: true,
})
export class ButtonComponent {
  @Prop() ariaLabel?: string;
  @Prop() text: string = '';
  @Prop() type?: 'button' | 'submit' | 'reset' = 'button';
  @Prop() disabled: boolean = false;
  @Prop() isRound: boolean = false;
  @Event() buttonClick!: EventEmitter<MouseEvent>;

  render() {
    return (
      <button
        aria-label={this.ariaLabel}
        class={`button ${this.isRound ? 'button--round' : ''}`}
        disabled={this.disabled}
        onClick={event => this.buttonClick.emit(event)}
        type={this.type}
      >
        {this.text}
      </button>
    );
  }
}