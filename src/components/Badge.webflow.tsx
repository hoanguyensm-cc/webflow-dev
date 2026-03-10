import { Badge } from './Badge';
import { props } from '@webflow/data-types';
import { declareComponent } from '@webflow/react';
import './Badge.css';

const BadgeWebflow = declareComponent(Badge, {
    name: 'Badge',
    description: 'A badge with variants',
    group: 'Info',
    props: {
        text: props.Text({
            name: "Text",
            defaultValue: "Hello World",
        }),
        image: props.Image({
            name: "Image",
        }),
        emoji: props.Text({
            name: "Emoji",
            defaultValue: "👋",
        }),
        emojiSize: props.Number({
            name: "Emoji Size",
            defaultValue: 1,
        }),
        showImage: props.Boolean({
            name: "Show Image",
            defaultValue: false,
        }),
        variant: props.Variant({
            name: "Variant",
            options: ["Light", "Dark"],
            defaultValue: "Light",
        }),
    },
});

export default BadgeWebflow;
