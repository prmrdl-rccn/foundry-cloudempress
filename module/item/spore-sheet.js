/**
 * Extend the basic MothershipItemSheet for spore items
 * @extends {MothershipItemSheet}
 */
import { MothershipItemSheet } from "./item-sheet.js";
export class MothershipSporeSheet extends MothershipItemSheet {

  /** @override */
  static get defaultOptions() {
    var options = {
      classes: ["mosh", "sheet", "item"],
      width: 600,
      height: 600,
      tabs: [{ navSelector: ".sheet-tabs", contentSelector: ".sheet-body", initial: "effect" }]
    };

    return foundry.utils.mergeObject(super.defaultOptions, options);
  }

  /** @override */
  async getData() {
    const data = await super.getData();

    data.enriched = [];
    data.enriched.description = await foundry.applications.ux.TextEditor.implementation.enrichHTML(data.system.description);
    data.enriched.effect = await foundry.applications.ux.TextEditor.implementation.enrichHTML(data.system.effect);

    return data;
  }
}
