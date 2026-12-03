import { Component, Prop, Method, h } from '@stencil/core';

@Component({
  tag: 'modal-component',
  styleUrl: 'modal-component.css',
  shadow: true,
})
export class ModalComponent {
  @Prop({ mutable: true }) open: boolean = false;
  @Prop() modalTitle?: string;

  @Method()
  async showModal() {
    this.open = true;
    this.dialogEl?.showModal();
  }

  @Method()
  async handleCloseModal() {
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
        <header>
          {this.modalTitle && <h2>{this.modalTitle}</h2>}
          <button class="button button--round" type="button" aria-label="Sluit modal" onClick={() => this.handleCloseModal()}>×</button>
        </header>
        <slot></slot>
      </dialog>
    );
  }
}