"""Export a 4TUNHUB Lab path into the Academy, as one JSON file.

The Lab (C:\\4TUNHUBLAB.COM, github AvrelSnow) holds the lessons as data
and renders them with its own engine: every number is the challenge's own,
filled in by its solution, and every practice check carries the band of
answers the grader would accept. This script runs that engine once and
writes what it produces, so the Academy needs no Python, no server and no
copy of the physics. The browser only compares a typed number to a band.

    python scripts/export-lab-path.py --lab C:\\4TUNHUBLAB.COM

Writes src/content/engineering-thinking.json, in English and in French.
Re-run it whenever a lesson changes in the Lab; never edit the JSON by hand.

A translation lives beside its English in the Lab (lessons/<id>.fr.yaml) and
holds words only: the same engine fills both with the same numbers. The
export stops if any French is missing, out of date with its English, or
differs from it in anything but words.

The five cards are exported as open. The checkpoint (never built in the
Lab) and the final challenge (shown by export-lab-challenges.py, in
Practice) carry no lessons. Card 5 teaches the STEP file the Lab's checker
reads; the Academy has no checker, so the sentences promising one are
replaced.
"""

import argparse
import json
import re
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parents[1]
OUT = HERE / "src" / "content" / "engineering-thinking.json"

# Cards that need the Lab's checker or grader stay in the Lab for now.
LAB_ONLY = {"checkpoint", "boss"}

LANGS = ("en", "fr")

# The lessons were written for the Lab. These few phrases name it as the
# place the student is; in the Academy that place is the path.
WORDING = {"en": [
    ("this Lab", "this path"),
    ("This Lab", "This path"),
    ("The Lab accepts your answer", "The final challenge accepts your answer"),
    # Nothing here reads an uploaded file.
    ("Model the part and send a STEP file a checker accepts", "Model the part and export it as a STEP file"),
    ("export a STEP file the checker reads", "export it as a STEP file"),
    ("From CAD to a file the checker reads", "From CAD to a STEP file"),
], "fr": [
    ("ce Lab", "ce parcours"),
    ("Ce Lab", "Ce parcours"),
    ("Le Lab accepte votre réponse", "Le défi final accepte votre réponse"),
    ("Modéliser la pièce et envoyer un fichier STEP qu'un vérificateur accepte",
     "Modéliser la pièce et l'exporter en fichier STEP"),
    ("exporter un fichier STEP que le vérificateur lit", "l'exporter en fichier STEP"),
    ("De la CAO à un fichier que le vérificateur lit", "De la CAO à un fichier STEP"),
]}

# Card 5 promises an upload the Academy does not have: these paragraphs are
# replaced in the rendered lesson, and the export stops if one has moved.
PROMISES = {
    "en": {"export": [
        (r"<p><strong>What happens after you send it\.</strong>.*?</p>",
         "<p><em>Uploading a file to be checked is not available here yet.</em></p>"),
        (r"\s*The proof is the part itself: send it with the challenge\.", ""),
    ]},
    "fr": {"export": [
        (r"<p><strong>Ce qui se passe après l(?:'|&#x27;)envoi\.</strong>.*?</p>",
         "<p><em>L'envoi d'un fichier à vérifier n'est pas encore disponible ici.</em></p>"),
        (r"\s*La preuve, c(?:'|&#x27;)est la pièce elle-même\s*: envoyez-la avec le défi\.", ""),
    ]},
}

# Said at the top of each Card 5 lesson: they describe that checker.
CHECKER_NOTE = {
    "en": ("<p><em>This lesson describes an automatic file checker. "
           "It is not available here yet.</em></p>"),
    "fr": ("<p><em>Cette leçon décrit un vérificateur automatique de fichiers. "
           "Il n'est pas encore disponible ici.</em></p>"),
}

# A lesson step: a <section> whose class list includes `step`. Steps never
# nest a <section>, so the first closing tag ends one.
STEP = re.compile(r'<section class="[^"]*\bstep\b[^"]*"[^>]*>.*?</section>', re.S)


def reword(text, lang):
    for old, new in WORDING[lang]:
        # The engine writes an apostrophe as an entity in some places.
        for q in ("'", "&#x27;"):
            text = text.replace(old.replace("'", q), new.replace("'", q))
    return text


def words(p, path_mod, lang):
    """Everything the path page and the lessons say, in one language."""
    r = path_mod.Renderer(p, lang, site=True)

    def t(table):
        # No falling back to English: an English line on a French page.
        return table[lang]

    def plain(text):
        return path_mod.typeset(reword(text, lang), lang)

    lessons = {}
    cards = []
    number = 0
    for n in p.nodes:
        if n["kind"] == "card":
            number += 1
        open_ = n["id"] not in LAB_ONLY
        entry = {
            "id": n["id"],
            "kind": n["kind"],
            "number": number if n["kind"] == "card" else None,
            "title": plain(t(n["title"])),
            "need": [plain(x) for x in t(n["need"])],
            "able": [plain(x) for x in t(n["able"])],
            "requires": list(n.get("requires", ())),
            # The bracket steps this card teaches: its Proven stamp.
            "feeds": list(n.get("feeds") or ()),
            "open": open_,
            "lessons": [],
        }
        for lid in n.get("lessons", ()):
            data = p.lesson(lid, lang)
            if data is None:
                sys.exit("error: lesson %s is not in %s" % (lid, lang))
            entry["lessons"].append({
                "id": lid,
                "title": plain(data["title"]),
                "minutes": int(data.get("minutes", 5)),
            })
            if not open_:
                continue
            page = r.lesson(lid)
            for pattern, new in PROMISES[lang].get(lid, ()):
                page, n_found = re.subn(pattern, lambda m: new, page, count=1, flags=re.S)
                if not n_found:
                    sys.exit("error: lesson %s (%s): %r has moved" % (lid, lang, pattern))
            steps = [reword(s, lang) for s in STEP.findall(page)]
            if not steps:
                sys.exit("error: lesson %s (%s) rendered no steps" % (lid, lang))
            if n["id"] == "card-5":
                steps[0] = steps[0].replace(">", ">" + CHECKER_NOTE[lang], 1)
            lessons[lid] = {
                "title": plain(data["title"]),
                "minutes": int(data.get("minutes", 5)),
                "card": n["id"],
                "steps": steps,
            }
        cards.append(entry)
    return {
        "title": plain(t(p.spec["title"])),
        "tagline": plain(t(p.spec["tagline"])),
        "need": [plain(x) for x in t(p.spec["need"])],
        "able": [plain(x) for x in t(p.spec["able"])],
        "cards": cards,
        "lessons": lessons,
    }


def main(argv=None):
    ap = argparse.ArgumentParser()
    ap.add_argument("--lab", required=True, help="the 4TUNHUB Lab repository")
    ap.add_argument("--path", default="branch-1")
    args = ap.parse_args(argv)

    lab = Path(args.lab).resolve()
    sys.path.insert(0, str(lab / "checker"))
    path_mod = __import__("4tunlab.path", fromlist=["path"])

    p = path_mod.load(lab / "paths" / args.path)
    problems = p.problems()
    for lang in LANGS:
        if lang != "en":
            problems += p.translation_problems(lang)
    if problems:
        for line in problems:
            print("error: " + line, file=sys.stderr)
        return 1

    # The wall bracket in pieces, one per card. It has no words but its label,
    # which the site supplies in both languages.
    drawing = (p.root / "pictures" / p.spec["assembly"]).read_text(encoding="utf-8")
    drawing = re.sub(r"<!--.*?-->", "", drawing, flags=re.S)
    drawing = re.sub(r'\s(?:role|aria-label)="[^"]*"', "", drawing)
    drawing = re.sub(r"\n\s*", "", drawing.strip())
    if "data-piece" not in drawing:
        print("error: the assembly drawing has no pieces", file=sys.stderr)
        return 1

    out = {
        "assembly": drawing,
        "source": "4TUNHUB Lab, paths/%s v%s" % (args.path, p.version),
    }
    for lang in LANGS:
        out[lang] = words(p, path_mod, lang)
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(out, ensure_ascii=False, indent=1) + "\n",
                   encoding="utf-8", newline="\n")
    print("%s: %d lessons in %s" % (OUT.relative_to(HERE), len(out["en"]["lessons"]),
                                    " and ".join(LANGS)))
    return 0


if __name__ == "__main__":
    sys.exit(main())
