import { Component, Prop, Method, h } from '@stencil/core';

@Component({
  tag: 'modal-component',
  styleUrl: 'modal-component.css',
  shadow: true,
})
export class ModalComponent {
  @Prop({ mutable: true }) open: boolean = false;

  @Method()
  async showModal() {
    this.open = true;
    this.dialogEl?.showModal();
  }

  @Method()
  async handleCloseModal() {
    console.log('Sluit die meuk! ', this.open)
    this.open = false;
    this.dialogEl?.close();
  }


  private dialogEl?: HTMLDialogElement;

  componentDidLoad() {
    if (this.dialogEl && this.open) {
      this.dialogEl.showModal();
    }
  }

  render() {
    return (
      <dialog ref={(el) => (this.dialogEl = el as HTMLDialogElement)} onClose={() => { this.open = false; }}>
        <button class="button button--round" type="button" aria-label="Sluit modal" onClick={() => this.handleCloseModal()}>×</button>
        <slot></slot>
      </dialog>
    );
  }
}