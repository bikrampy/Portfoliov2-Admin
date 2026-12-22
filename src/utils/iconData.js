// Icons are saved as their drawing (the SVG's shapes), not only as a name. That
// way the public site can draw any react-icons icon without including the whole
// library. The saved shape is:
//   { name, attr, child: [{ tag, attr, child }] }
import { Children } from "react";

const toShapes = (children) =>
    Children.toArray(children).map((element) => {
        const { children: inner, ...attr } = element.props;
        return { tag: element.type, attr, child: toShapes(inner) };
    });

// Reads the drawing out of a react-icons component, e.g. FaReact.
export const toIconData = (name, IconComponent) => {
    const { attr, children } = IconComponent({}).props;
    return { name, attr, child: toShapes(children) };
};
