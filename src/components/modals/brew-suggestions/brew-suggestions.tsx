import { Component, h, Prop } from "@stencil/core";
import type { CupFeedback } from "../../coffee-calculator/types";

const coffeeFeedback: { id: CupFeedback; label: string }[] = [
  { id: 'weak', label: 'slap / waterig' },
  { id: 'acidic', label: 'zuur' },
  { id: 'bitter', label: 'bitter' },
];

@Component({
  tag: 'brew-suggestions',
  shadow: true
})

export class BrewSuggestionsModal {
    @Prop() cupFeedback?: CupFeedback;

    render() {
        return (
            <section>
                <p>
                    De koffie was <strong>{this.cupFeedback === undefined ? 'fout: geen status' : coffeeFeedback.find(f => f.id === this.cupFeedback)?.label}</strong>.
                    Probeer de volgende aanpassingen. Het is aan te raden om per keer één wijzing te proberen, om te kijken of deze het gewenste effect geeft.
                </p>

                {this.cupFeedback === 'weak' && (
                    <ul class="list">
                        <li>Gebruik iets meer koffie</li>
                        <li>Probeer iets minder water te gebruiken</li>
                        <li>Iets fijner malen</li>
                    </ul>
                )}

                {this.cupFeedback === 'acidic' && (
                    <ul class="list">
                        <li>Gebruik iets meer koffie</li>
                        <li>Probeer iets heter water (een paar graden hoger)</li>
                        <li>Iets fijner malen</li>
                    </ul>
                )}
                
                {this.cupFeedback === 'bitter' && (
                    <ul class="list">
                        <li>Maal iets grover</li>
                        <li>Probeer iets kouder water (een paar graden lager)</li>
                    </ul>
                )}

                {this.cupFeedback === undefined && (
                    <p>Er is geen feedback beschikbaar, of uw apparaat is nog niet helemaal wakker. Gooi daar anders eens wat koffie overheen!</p>
                )}
            </section>
        );
    }
}

