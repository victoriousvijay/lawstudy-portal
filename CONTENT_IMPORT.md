# Semester 6 Study Material Import Guide

## Source

Expected local source folder:

`C:\Users\KABLEWALA IT\Downloads\LLB Study Material\6th sem notes`

## Destination

Copy files into:

```text
public/study-material/semester-6/
```

Recommended structure:

```text
public/study-material/semester-6/
  jurisprudence/
  labour-industrial-laws-2/
  family-law-2/
  public-international-law-2/
  law-of-crimes-ipc-1/
```

## Import Process

1. Scan the source folder recursively.
2. Ignore temporary files such as `~$filename.docx`.
3. Normalize filenames to safe kebab-case for public URLs.
4. Preserve the original filename in metadata.
5. Determine subject from folder name or filename.
6. Determine unit from filename when possible.
7. Record type, extension, size, and path.
8. Generate a material manifest.
9. Do not fabricate a unit mapping when uncertain.
10. Use `unitId: undefined` for unclassified material.

## Subject Matching Rules

Possible filename keywords:

### Jurisprudence
- jurisprudence
- legal theory
- natural law
- analytical school
- sociological school
- austin
- kelsen

### Labour and Industrial Laws II
- labour
- industrial
- trade union
- standing orders
- wages
- industrial dispute

### Family Law II
- muslim law
- mohammedan law
- marriage
- dower
- divorce
- wakf
- inheritance

### Public International Law II
- public international law
- international law
- treaty
- state responsibility
- united nations
- human rights

### Law of Crimes I — IPC I
- ipc
- penal code
- crime
- general exceptions
- abetment
- conspiracy
- offence

## Manifest Example

```ts
export const semester6Materials: StudyMaterial[] = [
  {
    id: 'semester-6-jurisprudence-unit-1-introduction-notes',
    slug: 'jurisprudence-unit-1-introduction-notes',
    title: 'Jurisprudence Unit I Notes',
    originalFilename: 'Jurisprudence Unit 1.pdf',
    subjectId: 'semester-6-jurisprudence',
    semester: 6,
    year: 3,
    unitId: 'semester-6-jurisprudence-unit-1',
    type: 'pdf',
    fileFormat: 'pdf',
    filePath: '/study-material/semester-6/jurisprudence/jurisprudence-unit-1.pdf',
    keywords: ['jurisprudence', 'unit 1'],
    isAvailable: true,
    previewSupported: true,
  },
];
```

## Missing Access Procedure

If Claude Code cannot access the Windows folder:

1. Create all destination folders.
2. Create an empty manifest.
3. Add a clear TODO section to `STATUS.md`.
4. Tell the user exactly where to copy files.
5. After files are copied, run the import script again.
6. Never generate fake placeholders with download links.
