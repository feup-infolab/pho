// Queries for the dropdown.

// TODO: add queries related to provenance
// FIXME: update data/ .ttl files with materialized inferred triples
export const QUERIES = [
  {
    name: 'Get appointment details',
    q: `SELECT ?appointmentId ?type ?serviceType ?serviceCategory ?specialty ?start ?end
WHERE {
  ?appointment a fhir:Appointment;
                 pho:id ?appointmentId;
                 fhir:subject pho:self.
  OPTIONAL { ?appointment fhir:appointmentType ?appointType .
             ?appointType rdfs:label ?appointmentType .}
  OPTIONAL { ?appointment fhir:serviceType ?servType.
             ?servType rdfs:label ?serviceType .}
  OPTIONAL { ?appointment fhir:serviceCategory ?servCategory .
             ?servCategory rdfs:label ?serviceCategory .}
  OPTIONAL { ?appointment fhir:specialty ?spec .
             ?spec rdfs:label ?specialty . }
  OPTIONAL { ?appointment fhir:start ?instantStart .
             ?instantStart time:inXSDDateTimeStamp ?start .}
  OPTIONAL { ?appointment fhir:end ?instantEnd .
             ?instantEnd time:inXSDDateTimeStamp ?end .}         
}` },
  {
    name: 'Get encounter details',
    q: `SELECT ?encounterId ?appointmentId ?class ?serviceType ?specialty ?start ?end
WHERE {
  ?encounter a fhir:Encounter;
               pho:id ?encounterId;
               fhir:subject pho:self.
  OPTIONAL { ?encounter fhir:appointment ?appointment .
             ?appointment pho:id ?appointmentId .}
  OPTIONAL { ?encounter w5:class ?class.}
  OPTIONAL { ?encounter fhir:serviceType ?servType.
             ?servType rdfs:label ?serviceType .}
  OPTIONAL { ?encounter fhir:specialty ?spec .
             ?spec rdfs:label ?specialty .}
  OPTIONAL { ?encounter fhir:actualPeriod ?interval .}
  OPTIONAL { ?interval time:hasBeginning ?instantStart .
             ?instantStart time:inXSDDateTimeStamp ?start  .}
  OPTIONAL { ?interval time:hasEnd ?instantEnd .
             ?instantEnd time:inXSDDateTimeStamp ?end .}
}` },
  {
    name: 'Get active diagnoses',
    q: `SELECT ?conditionCode ?onsetDate ?encounterId ?recordGenerationTime 
WHERE { ?condition a fhir:Condition ;
                     fhir:subject pho:self ;
                     fhir:clinicalStatus pho_data:active .
  OPTIONAL { ?condition fhir:encounter ?encounter .
             ?encounter pho:id ?encounterId .}
  OPTIONAL { ?condition fhir:code ?code .
             ?code rdfs:label ?conditionCode .}
  OPTIONAL { ?condition fhir:onset ?onsetInstant .
             ?onsetInstant time:inXSDDate ?onsetDate .}
  OPTIONAL { ?condition prov:generatedAtTime ?recordGenerationTime.}
}`
  },
  {
    name: 'Get resolved diagnoses',
    q: `SELECT ?conditionCode ?onsetDate ?encounterId ?recordGenerationTime 
WHERE { ?condition a fhir:Condition ;
                     fhir:subject pho:self ;
                     fhir:clinicalStatus pho_data:resolved .
  OPTIONAL { ?condition fhir:encounter ?encounter .
             ?encounter pho:id ?encounterId .}
  OPTIONAL { ?condition fhir:code ?code .
             ?code rdfs:label ?conditionCode .}
  OPTIONAL { ?condition fhir:onset ?onsetInstant .
             ?onsetInstant time:inXSDDate ?onsetDate .}
  OPTIONAL { ?condition prov:generatedAtTime ?recordGenerationTime.}
}`
  },
  {
    name: 'Get prescribed medications',
    q: `SELECT ?medicationCode ?doseSequence ?medicationPerDose ?doseFrequency ?dosePeriod ?periodUnit ?requesterName ?recordGenerationTime ?encounterId 
WHERE { ?prescription a pho:MedicationPrescription;
                        fhir:subject pho:self.

  OPTIONAL { ?prescription fhir:medication ?code.
             ?code rdfs:label ?medicationCode.}
  OPTIONAL { ?prescription fhir:encounter ?encounter.
             ?encounter pho:id ?encounterId.}
  OPTIONAL { ?prescription fhir:requester ?requester.
             ?requester pho:humanName ?requesterName.}
  OPTIONAL { ?prescription fhir:dosageInstruction ?dosage.
             ?dosage pho:sequence ?doseSequence.}
  OPTIONAL { ?prescription fhir:dosageInstruction ?dosage.
             ?dosage fhir:doseAndRate ?doseAndRate.
             ?doseAndRate pho:value ?medicationPerDose.}
  OPTIONAL { ?prescription fhir:dosageInstruction ?dosage.
             ?dosage fhir:doseAndRate ?doseAndRate.
             ?doseAndRate fhir:timing ?timing.
             ?timing fhir:repeat ?repeat.
             ?repeat pho:frequency ?doseFrequency .}
  OPTIONAL { ?prescription fhir:dosageInstruction ?dosage.
             ?dosage fhir:doseAndRate ?doseAndRate.
             ?doseAndRate fhir:timing ?timing.
             ?timing fhir:repeat ?repeat.
             ?repeat pho:period ?dosePeriod;
                     pho:periodUnit ?periodUnit .}
  OPTIONAL { ?prescription prov:generatedAtTime ?recordGenerationTime.}
}`
  },
  {
    name: 'Get allergies and intolerances',
    q: `SELECT ?code ?criticality ?clinicalStatus ?type ?category ?recordGenerationTime
WHERE { ?allergy a fhir:AllergyIntolerance ;
                   fhir:subject pho:self .
  OPTIONAL { ?allergy fhir:clinicalStatus ?clinicalStatus .}
  OPTIONAL { ?allergy fhir:code ?allergyCode .
             ?allergyCode rdfs:label ?code .}
  OPTIONAL { ?allergy fhir:criticality ?criticality .}
  OPTIONAL { ?allergy fhir:type ?type .}
  OPTIONAL { ?allergy fhir:category ?category .}
  OPTIONAL { ?allergy prov:generatedAtTime ?recordGenerationTime .}
}`
  },
  {
    name: 'Get procedure details',
    q: `SELECT ?procedureCode ?date ?encounterId
WHERE { ?procedure a fhir:Procedure ;
                     fhir:subject pho:self .
  OPTIONAL {?procedure fhir:code ?code .
            ?code rdfs:label ?procedureCode .}
  OPTIONAL {?procedure fhir:encounter ?encounter .
            ?encounter pho:id ?encounterId .}
  OPTIONAL {?procedure fhir:occurence ?interval .
            ?interval time:hasBeginning ?startInstant .
            ?startInstant time:inXSDDate ?date}
}`
  },
  {
    name: 'Get diagnostic reports details',
    q: `SELECT ?reportCode ?recordGenerationTime ?reportUrl ?encounterId 
WHERE { ?report a fhir:DiagnosticReport ;
                     fhir:subject pho:self .
    OPTIONAL {?report fhir:presentedForm ?attachment .
              ?attachment pho:url ?reportUrl .}
    OPTIONAL {?report fhir:encounter ?encounter .
              ?encounter pho:id ?encounterId .}
    OPTIONAL {?report fhir:code ?code .
              ?code rdfs:label ?reportCode .}
    OPTIONAL {?report prov:generatedAtTime ?recordGenerationTime .}
}`
  },
  {
    name: 'Get diagnostic report results',
    q: `SELECT ?reportId ?reportCode ?observationCode ?value ?unit
WHERE { ?report a fhir:DiagnosticReport ;
                  pho:id ?reportId ;
                  fhir:subject pho:self .
    OPTIONAL {?report fhir:result ?result .
              ?result fhir:code ?observCode .
              ?observCode rdfs:label ?observationCode .}
    OPTIONAL {?report fhir:result ?result .
              ?result fhir:value ?quantity .
              ?quantity pho:value ?value ;
                        pho:unit ?unit .}
    OPTIONAL {?report fhir:code ?code .
              ?code rdfs:label ?reportCode .}
    OPTIONAL {?report prov:generatedAtTime ?recordGenerationTime .}
}`
  },
  {
    name: 'Get imaging study details',
    q: `SELECT ?studyId ?procedure ?date ?encounterId
WHERE { ?study a fhir:ImagingStudy ;
                  pho:id ?studyId ;
                  fhir:subject pho:self .
    OPTIONAL {?study fhir:procedure ?proc .
              ?proc rdfs:label ?procedure .}
    OPTIONAL {?study fhir:encounter ?encounter .
              ?encounter pho:id ?encounterId .}
    OPTIONAL {?study fhir:started ?startInstant .
              ?startInstant time:inXSDDate ?date}
}`
  },
  {
    name: 'Get family member history',
    q: `SELECT ?relationship ?conditionCode ?onsetAge ?conditionOutcome ?deceasedAge ?recordGenerationTime
WHERE { ?history a fhir:FamilyMemberHistory ;
                   fhir:patient pho:self ;
                   fhir:relationship ?rel .
        ?rel rdfs:label ?relationship .
  OPTIONAL {?history fhir:condition ?condition .
            ?condition fhir:code ?code .
            ?code rdfs:label ?conditionCode.}
  OPTIONAL {?history fhir:condition ?condition .
            ?condition fhir:outcome ?outcome .
            ?outcome rdfs:label ?conditionOutcome.}
  OPTIONAL {?history fhir:condition ?condition .
            ?condition fhir:onset ?onset .
            ?onset pho:value ?onsetAge .}
  OPTIONAL {?history fhir:deceased ?deceased .
            ?deceased pho:value ?deceasedAge.}
  OPTIONAL {?history prov:generatedAtTime ?recordGenerationTime .}
}`
  }
];
