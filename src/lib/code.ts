/** Genetischer Code (mRNA-Codons) – entspricht der Code-Tabelle / Code-Sonne in Skript 3. */
export const BASES = ['U', 'C', 'A', 'G'] as const;

const AA = 'Phe Phe Leu Leu Ser Ser Ser Ser Tyr Tyr Stopp Stopp Cys Cys Stopp Trp Leu Leu Leu Leu Pro Pro Pro Pro His His Gln Gln Arg Arg Arg Arg Ile Ile Ile Met Thr Thr Thr Thr Asn Asn Lys Lys Ser Ser Arg Arg Val Val Val Val Ala Ala Ala Ala Asp Asp Glu Glu Gly Gly Gly Gly'.split(
  ' '
);

/** Reihenfolge: erste Base × 16 + zweite Base × 4 + dritte Base */
export const CODE: Record<string, string> = {};
{
  let i = 0;
  for (const a of BASES) for (const b of BASES) for (const c of BASES) CODE[a + b + c] = AA[i++];
}

export const AA_NAMES: Record<string, string> = {
  Ala: 'Alanin',
  Arg: 'Arginin',
  Asn: 'Asparagin',
  Asp: 'Asparaginsäure',
  Cys: 'Cystein',
  Gln: 'Glutamin',
  Glu: 'Glutaminsäure',
  Gly: 'Glycin',
  His: 'Histidin',
  Ile: 'Isoleucin',
  Leu: 'Leucin',
  Lys: 'Lysin',
  Met: 'Methionin',
  Phe: 'Phenylalanin',
  Pro: 'Prolin',
  Ser: 'Serin',
  Thr: 'Threonin',
  Trp: 'Tryptophan',
  Tyr: 'Tyrosin',
  Val: 'Valin',
  Stopp: 'Stoppcodon'
};
