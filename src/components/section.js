/**
 * Crea un elemento <section> con un título <h2> y un párrafo <p> opcional.
 * @param {string} title - Título de la sección.
 * @param {string} [description] - Descripción opcional de la sección.
 * @returns {HTMLElement} El elemento <section> construido.
 */
export function Section(title, description) {
        const section = document.createElement("section");
const heading = document.createElement("h2");
      heading.textContent = title;
  section.appendChild(heading);

  if (description) {
    const paragraph = document.createElement("p");
    paragraph.textContent = description;
    section.appendChild(paragraph);
  }

  return section;
}
