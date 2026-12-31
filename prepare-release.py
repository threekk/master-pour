"""Build an open-source catalog from an existing authorized source snapshot.
Public release contains only records without an indicated external upstream source,
not the full source collection. No ranking rows, official recipe archive or images."""
import json,pathlib,sys
src=json.load(open(sys.argv[1],encoding='utf-8'))
out={'schema_version':'1.0.0-public','snapshot_date':'2026-12-31','edition':'open-source','iba_source':src['iba_source'],
'community':[], 'community_sources':[], 'rank_sources':[], 'training':[]}
for row in src['community']:
 if row.get('upstream_reference'): continue
 # Preserve factual recipe fields and source attribution; omit original photos, copy, directions, and optional personal handles.
 r={k:row[k] for k in ['name','source_group','source','source_commit','source_path','ingredients','techniques'] if k in row}
 r['detail_status']='community_formula_not_individually_verified'
 r['license_claim']='MIT source repository; no external upstream source indicated'
 r['ingredients']=[{k:i[k] for k in ['ingredient','amount_text','unit','optional'] if k in i} for i in r['ingredients']]
 out['community'].append(r)
for row in src['community_sources']:
 r={k:row[k] for k in ['id','repo','commit','license','license_notice']}
 r['accepted']=sum(x['source_group']==row['id'] for x in out['community'])
 out['community_sources'].append(r)
for r in src['ranking_history']:
 out['rank_sources'].append({k:r[k] for k in ['year','region','source','publisher']})
out['rank_sources'].sort(key=lambda x:(-x['year'],x['region']))
pathlib.Path('knowledge-base.json').write_text(json.dumps(out,ensure_ascii=False,indent=2),encoding='utf-8')
print('community',len(out['community']),'rank source links',len(out['rank_sources']))
