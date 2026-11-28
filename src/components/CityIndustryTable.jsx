import PropTypes from 'prop-types';
import React, { useState, useMemo } from 'react';
import { Briefcase, AlertCircle, MapPin, X, ChevronDown, ChevronUp } from 'lucide-react';
import { SortIcon } from '../hooks/useTableSort';
import { useDashboardData } from '../context/DashboardContext';
import { selectJobVolumeEstimates, selectLevelIndustryBenchmarks, getOpportunityBadge } from '../utils/selectors';
import DownloadCSVButton from './DownloadCSVButton';
import InfoTip from './InfoTip';

const DEFAULT_VISIBLE_ROWS = 10;

export default function CityIndustryTable({ 
  cityIndustryMatrix, 
  allIndustries, 
  matrixRegion,
  setMatrixRegion,
  matrixIndustry,
  setMatrixIndustry,
  selectedCityFilter = '',
  setSelectedCityFilter,
  matrixSortField,
  matrixSortDirection,
  handleMatrixSort,
  onMatrixKeyDown
}) {
  const { regionalData, levelData, jobVolumeData } = useDashboardData();
  const [selectedLevel, setSelectedLevel] = useState('Intermediate');
  const [showAllRows, setShowAllRows] = useState(false);

  const levelBenchmarks = useMemo(() => {
    return selectLevelIndustryBenchmarks(levelData, selectedLevel);
  }, [levelData, selectedLevel]);

  const totalRows = cityIndustryMatrix?.length || 0;
  const visibleMatrix = showAllRows
    ? (cityIndustryMatrix || [])
    : (cityIndustryMatrix || []).slice(0, DEFAULT_VISIBLE_ROWS);

  return (
    <section className="glass-card section-card" aria-labelledby="city-industry-matrix-title">
        <div className="card-header-flex">
          <div>
            <h2 id="city-industry-matrix-title" className="card-title">
              <Briefcase size={22} className="text-gradient" aria-hidden="true" />
              City x Industry Vacancy & Calibrated Opportunity Score Matrix
            </h2>
            <p className="card-subtitle">
              Granular vacancy indices and <strong>Market Concentration-Weighted Opportunity Scores</strong> across specific NZ cities and industry sectors. Click a region on the map above or filter below.
            </p>
            {matrixRegion && matrixRegion !== 'All' && (
              <button
                type="button"
                onClick={() => setMatrixRegion('All')}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  marginTop: '8px',
                  padding: '5px 12px',
                  borderRadius: '999px',
                  background: 'var(--primary-gradient-subtle)',
                  border: '1px solid var(--border-accent)',
                  color: 'var(--text-main)',
                  fontSize: '0.8rem',
                  fontWeight: '700',
                  cursor: 'pointer',
                }}
              >
                <MapPin size={13} color="var(--accent-cyan)" aria-hidden="true" />
                Filtered by: {matrixRegion}
                <X size={13} aria-hidden="true" />
              </button>
            )}
          </div>

          <div className="filter-group">
            {setSelectedCityFilter && (
              <div>
                <label htmlFor="matrix-city-search" className="navbar-subtitle" style={{ display: 'block', marginBottom: '4px' }}>Search City:</label>
                <input
                  id="matrix-city-search"
                  type="text"
                  placeholder="e.g. Hamilton, Dunedin…"
                  className="select-control"
                  style={{ width: '100%', maxWidth: '190px' }}
                  value={selectedCityFilter}
                  onChange={(e) => setSelectedCityFilter(e.target.value)}
                  aria-label="Filter matrix by NZ city name"
                />
              </div>
            )}

            <div>
              <label htmlFor="matrix-region-select" className="navbar-subtitle" style={{ display: 'block', marginBottom: '4px' }}>Region:</label>
              <select 
                id="matrix-region-select"
                className="select-control"
                value={matrixRegion}
                onChange={(e) => setMatrixRegion(e.target.value)}
                aria-label="Filter matrix by Region"
              >
                <option value="All">All Regions</option>
                {regionalData.regions.map((r, i) => (
                  <option key={i} value={r.region_name}>{r.region_name}</option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="matrix-industry-select" className="navbar-subtitle" style={{ display: 'block', marginBottom: '4px' }}>Industry:</label>
              <select 
                id="matrix-industry-select"
                className="select-control"
                value={matrixIndustry}
                onChange={(e) => setMatrixIndustry(e.target.value)}
                aria-label="Filter matrix by Industry"
              >
                <option value="All">All Industry Sectors</option>
                {allIndustries.map((ind, i) => (
                  <option key={i} value={ind}>{ind}</option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="matrix-level-select" className="navbar-subtitle" style={{ display: 'block', marginBottom: '4px' }}>Seniority Level:</label>
              <select 
                id="matrix-level-select"
                className="select-control"
                value={selectedLevel}
                onChange={(e) => setSelectedLevel(e.target.value)}
                aria-label="Filter matrix by Seniority Level"
              >
                <option value="Junior">Junior (0-2 Yrs)</option>
                <option value="Intermediate">Intermediate (3-5 Yrs)</option>
                <option value="Senior">Senior (6+ Yrs)</option>
                <option value="Lead / Executive">Lead / Exec (10+ Yrs)</option>
              </select>
            </div>

            <DownloadCSVButton 
              data={cityIndustryMatrix} 
              filename="nz_city_industry_vacancy_matrix.csv" 
              label="Export Matrix CSV" 
            />
          </div>
        </div>

        {cityIndustryMatrix.length === 0 ? (
          <div className="no-data-banner">
            <AlertCircle size={20} aria-hidden="true" />
            <span>No industry vacancy data available for this selection.</span>
          </div>
        ) : (
          <div className="custom-table-container">
            <table className="custom-table" aria-label="City Industry Vacancies Table">
              <thead>
                <tr>
                  <th scope="col" role="button" tabIndex={0} style={{ cursor: 'pointer' }} onClick={() => handleMatrixSort('region_name')} onKeyDown={(e) => onMatrixKeyDown(e, 'region_name')}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                      Region / Cities
                      <InfoTip text="MBIE labour market region and the major urban centres grouped within it." label="Explain Region / Cities" />
                      <SortIcon field="region_name" sortField={matrixSortField} sortDirection={matrixSortDirection} />
                    </div>
                  </th>
                  <th scope="col" role="button" tabIndex={0} style={{ cursor: 'pointer' }} onClick={() => handleMatrixSort('industry')} onKeyDown={(e) => onMatrixKeyDown(e, 'industry')}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                      Industry Sector
                      <InfoTip text="Broad ANZSIC industry sector tracked by MBIE Jobs Online." label="Explain Industry Sector" />
                      <SortIcon field="industry" sortField={matrixSortField} sortDirection={matrixSortDirection} />
                    </div>
                  </th>
                  <th scope="col" role="button" tabIndex={0} style={{ cursor: 'pointer' }} onClick={() => handleMatrixSort('opportunity_score')} onKeyDown={(e) => onMatrixKeyDown(e, 'opportunity_score')}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                      Opportunity Score (0–100)
                      <InfoTip
                        label="How Opportunity Score is calculated"
                        text="Unified 0–100 score combining pay benchmark (40 pts), YoY hiring growth (35 pts), and regional industry share × demand adjusted for seniority competition (25 pts). 70+ High Opportunity, 50–69 Balanced, <50 Competitive."
                      />
                      <SortIcon field="opportunity_score" sortField={matrixSortField} sortDirection={matrixSortDirection} />
                    </div>
                  </th>
                  <th scope="col">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                      Est. Annual Openings
                      <InfoTip
                        label="How Annual Openings are estimated"
                        text="Extrapolated from Stats NZ Industry Workforce Size × LEED Annual Turnover Rate × Regional Share × Seniority Distribution."
                      />
                    </div>
                  </th>
                  <th scope="col" role="button" tabIndex={0} style={{ cursor: 'pointer' }} onClick={() => handleMatrixSort('current_vacancy_index')} onKeyDown={(e) => onMatrixKeyDown(e, 'current_vacancy_index')}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                      MBIE Vacancy Index
                      <InfoTip text="Online job ad volume relative to the May 2007 baseline (= 100). Values above 100 indicate higher posting volume than May 2007." label="Explain MBIE Vacancy Index" />
                      <SortIcon field="current_vacancy_index" sortField={matrixSortField} sortDirection={matrixSortDirection} />
                    </div>
                  </th>
                  <th scope="col" role="button" tabIndex={0} style={{ cursor: 'pointer' }} onClick={() => handleMatrixSort('yoy_growth_percent')} onKeyDown={(e) => onMatrixKeyDown(e, 'yoy_growth_percent')}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                      YoY Vacancy Growth (%)
                      <InfoTip text="Percentage change in online job postings compared to the same quarter one year earlier." label="Explain YoY Vacancy Growth" />
                      <SortIcon field="yoy_growth_percent" sortField={matrixSortField} sortDirection={matrixSortDirection} />
                    </div>
                  </th>
                  <th scope="col" role="button" tabIndex={0} style={{ cursor: 'pointer' }} onClick={() => handleMatrixSort('hourly_income')} onKeyDown={(e) => onMatrixKeyDown(e, 'hourly_income')}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                      Hourly Wage (40 hr/wk)
                      <InfoTip text="Estimated hourly pay range for the selected seniority level based on Stats NZ, Hays, and Absolute IT benchmarks." label="Explain Hourly Wage" />
                      <SortIcon field="hourly_income" sortField={matrixSortField} sortDirection={matrixSortDirection} />
                    </div>
                  </th>
                  <th scope="col" role="button" tabIndex={0} style={{ cursor: 'pointer' }} onClick={() => handleMatrixSort('median_weekly_income')} onKeyDown={(e) => onMatrixKeyDown(e, 'median_weekly_income')}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                      Median Weekly Wage
                      <InfoTip text="Estimated median weekly gross earnings before tax for this sector and seniority level." label="Explain Median Weekly Wage" />
                      <SortIcon field="median_weekly_income" sortField={matrixSortField} sortDirection={matrixSortDirection} />
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody>
                {visibleMatrix.map((row) => {
                  const levelDist = levelBenchmarks?.industries?.[row.industry]?.regional_distribution?.[row.region_name];
                  const oppScore = levelDist ? levelDist.opportunity_score : row.opportunity_score;
                  
                  return (
                  <tr key={`${row.region_name}-${row.industry}`}>
                    <td style={{ fontWeight: '700', color: 'var(--text-main)' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <MapPin size={16} color="#4f46e5" aria-hidden="true" style={{ flexShrink: 0 }} />
                        <span>{row.region_name}</span>
                      </div>
                      {row.cities_included?.length > 0 && (
                        <div style={{ fontSize: '0.72rem', fontWeight: '500', color: 'var(--text-muted)', marginTop: '3px', paddingLeft: '24px' }}>
                          {row.cities_included.join(', ')}
                        </div>
                      )}
                    </td>
                    <td style={{ fontWeight: '600' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <Briefcase size={16} color="#0284c7" aria-hidden="true" />
                        {row.industry}
                      </div>
                    </td>
                    <td>
                      {oppScore ? (() => {
                        const badge = getOpportunityBadge(oppScore);
                        return (
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '3px', alignItems: 'flex-start' }}>
                            <span className={`badge ${badge.variant} tabular-nums`} style={{ fontWeight: '900', fontSize: '0.85rem' }}>
                              {oppScore} pts
                            </span>
                            <span style={{ fontSize: '0.72rem', color: badge.iconColor, fontWeight: '700' }}>
                              {badge.label}
                            </span>
                          </div>
                        );
                      })() : (
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>N/A</span>
                      )}
                    </td>
                    <td>
                      {(() => {
                        const est = selectJobVolumeEstimates(jobVolumeData, row.industry, row.region_name, selectedLevel);
                        return est !== null ? (
                          <span className="badge badge-cyan tabular-nums" style={{ fontWeight: '800', fontSize: '0.85rem' }}>
                            ~{est.toLocaleString()} roles
                          </span>
                        ) : (
                          <span style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>N/A</span>
                        );
                      })()}
                    </td>
                    <td className="tabular-nums" style={{ fontWeight: '700', color: '#4f46e5' }}>
                      {row.current_vacancy_index !== null ? row.current_vacancy_index : 'No data available'}
                    </td>
                    <td>
                      {row.yoy_growth_percent !== null ? (
                        <span className={`tabular-nums ${row.yoy_growth_percent >= 0 ? "trend-up" : "trend-down"}`}>
                          {row.yoy_growth_percent > 0 ? '+' : ''}{row.yoy_growth_percent}%
                        </span>
                      ) : (
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>No data available</span>
                      )}
                    </td>
                    <td className="tabular-nums" style={{ fontWeight: '700', color: '#059669' }}>
                      {levelBenchmarks && levelBenchmarks.industries[row.industry] ? (
                        levelBenchmarks.industries[row.industry].salary_range_hourly
                      ) : (
                        `$${row.hourly_income ? row.hourly_income.toFixed(2) : (row.median_weekly_income / 40.0).toFixed(2)} / hr`
                      )}
                    </td>
                    <td className="tabular-nums" style={{ fontWeight: '600' }}>
                      {levelBenchmarks && levelBenchmarks.industries[row.industry] ? (
                        `$${levelBenchmarks.industries[row.industry].median_weekly.toLocaleString()} / wk`
                      ) : (
                        `$${row.median_weekly_income ? row.median_weekly_income.toLocaleString() : 'N/A'} / wk`
                      )}
                    </td>
                  </tr>
                  );
                })}
              </tbody>
            </table>

            {totalRows > DEFAULT_VISIBLE_ROWS && (
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '12px',
                  flexWrap: 'wrap',
                  marginTop: '16px',
                  paddingTop: '14px',
                  borderTop: '1px solid var(--border-subtle)',
                }}
              >
                <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                  Showing <strong>{visibleMatrix.length}</strong> of <strong>{totalRows}</strong> rows
                </span>
                <button
                  type="button"
                  className="nav-tab-btn active"
                  onClick={() => setShowAllRows((prev) => !prev)}
                  style={{ padding: '7px 14px', fontSize: '0.82rem' }}
                >
                  {showAllRows ? (
                    <>
                      <ChevronUp size={15} aria-hidden="true" />
                      Show Top {DEFAULT_VISIBLE_ROWS} only
                    </>
                  ) : (
                    <>
                      <ChevronDown size={15} aria-hidden="true" />
                      Show all {totalRows} rows
                    </>
                  )}
                </button>
              </div>
            )}
          </div>
        )}
      </section>
  );
}

CityIndustryTable.propTypes = {
  cityIndustryMatrix: PropTypes.array,
  allIndustries: PropTypes.array,
  matrixRegion: PropTypes.string,
  setMatrixRegion: PropTypes.func,
  matrixIndustry: PropTypes.string,
  setMatrixIndustry: PropTypes.func,
  selectedCityFilter: PropTypes.string,
  setSelectedCityFilter: PropTypes.func,
  matrixSortField: PropTypes.string,
  matrixSortDirection: PropTypes.oneOf(['asc', 'desc', 'none']),
  handleMatrixSort: PropTypes.func,
  onMatrixKeyDown: PropTypes.func
};
