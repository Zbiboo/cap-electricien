"""Génère guide-projet.docx à partir de NOTIONS.md.

Usage :  python3 scripts/generer_guide.py
Nécessite le paquet python-docx (pip install python-docx).

Gère le Markdown utilisé dans NOTIONS.md : titres (#), paragraphes, listes (- et 1.),
tableaux (| … |), blocs de code (```), **gras** et `code`.
"""
import re
from pathlib import Path

from docx import Document
from docx.shared import Pt

RACINE = Path(__file__).resolve().parent.parent
SOURCE = RACINE / "NOTIONS.md"
CIBLE = RACINE / "guide-projet.docx"


def ajouter_texte(paragraphe, texte):
    """Ajoute du texte en gérant **gras** et `code`."""
    for morceau in re.split(r"(\*\*[^*]+\*\*|`[^`]+`)", texte):
        if not morceau:
            continue
        if morceau.startswith("**") and morceau.endswith("**"):
            paragraphe.add_run(morceau[2:-2]).bold = True
        elif morceau.startswith("`") and morceau.endswith("`"):
            run = paragraphe.add_run(morceau[1:-1])
            run.font.name = "Courier New"
        else:
            paragraphe.add_run(morceau)


def cellules(ligne):
    return [c.strip() for c in ligne.strip().strip("|").split("|")]


def main():
    doc = Document()
    doc.styles["Normal"].font.size = Pt(11)
    lignes = SOURCE.read_text(encoding="utf-8").splitlines()
    i = 0
    while i < len(lignes):
        ligne = lignes[i]
        if ligne.startswith("```"):
            i += 1
            code = []
            while i < len(lignes) and not lignes[i].startswith("```"):
                code.append(lignes[i])
                i += 1
            p = doc.add_paragraph()
            run = p.add_run("\n".join(code))
            run.font.name = "Courier New"
            run.font.size = Pt(9)
        elif ligne.startswith("|"):
            bloc = []
            while i < len(lignes) and lignes[i].startswith("|"):
                bloc.append(lignes[i])
                i += 1
            i -= 1
            entete, corps = cellules(bloc[0]), [cellules(l) for l in bloc[2:]]
            table = doc.add_table(rows=1, cols=len(entete))
            table.style = "Table Grid"
            for j, txt in enumerate(entete):
                cell = table.rows[0].cells[j]
                cell.text = ""
                ajouter_texte(cell.paragraphs[0], f"**{txt}**")
            for rang in corps:
                cells = table.add_row().cells
                for j, txt in enumerate(rang[: len(entete)]):
                    cells[j].text = ""
                    ajouter_texte(cells[j].paragraphs[0], txt)
        elif m := re.match(r"^(#{1,4})\s+(.*)", ligne):
            doc.add_heading(m.group(2), level=len(m.group(1)) - 1 if len(m.group(1)) > 1 else 0)
        elif m := re.match(r"^(\s*)[-*]\s+(.*)", ligne):
            style = "List Bullet 2" if len(m.group(1)) >= 2 else "List Bullet"
            ajouter_texte(doc.add_paragraph(style=style), m.group(2))
        elif m := re.match(r"^\d+\.\s+(.*)", ligne):
            ajouter_texte(doc.add_paragraph(style="List Number"), m.group(1))
        elif ligne.strip():
            ajouter_texte(doc.add_paragraph(), ligne)
        i += 1
    doc.save(CIBLE)
    print(f"Guide généré : {CIBLE}")


if __name__ == "__main__":
    main()
