import RegionalLeaderboard from './RegionalLeaderboard';
import NZRegionalMap from './NZRegionalMap';
import CityIndustryTable from './CityIndustryTable';
import CityComparisonWidget from './CityComparisonWidget';
import React, { useState, useMemo } from 'react';
import { 
  selectFilteredRegions, 
  selectRegionalChartData, 
  selectFilteredCityIndustryVacancies,
  selectLevelIndustryBenchmarks,
  selectJobVolumeEstimates,
  calculateNZTakeHomePay,
  getOpportunityBadge
} from '../utils/selectors';
import { useDashboardData } from '../context/DashboardContext';
import DownloadCSVButton from './DownloadCSVButton';
import InfoTip from './InfoTip';
import { 
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, Legend 
} from 'recharts';
import { 
  MapPin, Award, ArrowUpRight, Database, Users, AlertCircle, Calculator, Briefcase, Home, UserCheck, Zap, Star, Info, ShieldCheck, ChevronDown, ChevronUp, Table
} from 'lucide-react';
import { useTableSort, SortIcon } from '../hooks/useTableSort';
import { useDebounce } from '../hooks/useDebounce';

export default function RegionalMatrix() {
  const { regionalData, cityIndustryData, levelData, jobVolumeData } = useDashboardData();
  const [selectedIsland, setSelectedIsland] = useState('All');
  const [selectedCityFilter, setSelectedCityFilter] = useState('');
  const [useTakeHomePay, setUseTakeHomePay] = useState(false);
  
  // Debounce search query to prevent high-frequency re-filtering on keystrokes
  const debouncedCityFilter = useDebounce(selectedCityFilter, 250);

  // Regional Summary Sorting State
  const { 
    sortField, 
    sortDirection, 
    handleSort, 
    onKeyDown
  } = useTableSort('opportunity_score', 'desc');

  // City x Industry Matrix Filter & Sorting State
  const [matrixRegion, setMatrixRegion] = useState('All');
  const [matrixIndustry, setMatrixIndustry] = useState('All');
  const [showRegionalTable, setShowRegionalTable] = useState(false);
  const [showComparator, setShowComparator] = useState(false);
  const [showFormulaCard, setShowFormulaCard] = useState(false);
  const [compareRequest, setCompareRequest] = useState(null);
  
  const { 
    sortField: matrixSortField, 
    sortDirection: matrixSortDirection, 
    handleSort: handleMatrixSort, 
    onKeyDown: onMatrixKeyDown
  } = useTableSort('opportunity_score', 'desc');

  const filteredRegions = useMemo(() => {
    return selectFilteredRegions(regionalData, selectedIsland, debouncedCityFilter, sortField, sortDirection);
  }, [regionalData, selectedIsland, debouncedCityFilter, sortField, sortDirection]);

  // Opportunity Score Leaderboard Ranking (Top 4 Regions)
  const topOpportunityLeaderboard = useMemo(() => {
    const all = regionalData?.regions || [];
    return [...all].sort((a, b) => (b.opportunity_score || 0) - (a.opportunity_score || 0)).slice(0, 4);
  }, [regionalData]);

  const chartData = useMemo(() => {
    return selectRegionalChartData(filteredRegions);
  }, [filteredRegions]);

  const cityIndustryMatrix = useMemo(() => {
    return selectFilteredCityIndustryVacancies(
      cityIndustryData, 
      matrixRegion, 
      matrixIndustry, 
      debouncedCityFilter, 
      matrixSortField, 
      matrixSortDirection
    );
  }, [cityIndustryData, matrixRegion, matrixIndustry, debouncedCityFilter, matrixSortField, matrixSortDirection]);

  if (!regionalData || !regionalData.regions || regionalData.regions.length === 0) {
    return (
      <div className="glass-card section-card" role="status" aria-live="polite">
        <div className="no-data-banner">
          <AlertCircle size={20} aria-hidden="true" />
          <span>No regional data available. Ensure the ETL pipeline has executed successfully.</span>
        </div>
      </div>
    );
  }

  const allIndustries = cityIndustryData?.industries || [
    'Business services', 'Construction', 'Education', 'Health care', 
    'Hospitality', 'IT', 'Manufacturing', 'Primary', 'Sales', 'Other'
  ];

  return (
    <div>
      {/* HIGHLIGHT BANNER: Working-Age Opportunity Score Leaderboard */}
      <RegionalLeaderboard data={topOpportunityLeaderboard} />

      {/* INTERACTIVE MAP: 2D NZ Choropleth + Detail Card (drives matrixRegion filter below) */}
      <NZRegionalMap
        regions={regionalData.regions}
        metadata={regionalData.metadata}
        selectedRegion={matrixRegion}
        onSelectRegion={setMatrixRegion}
        onCompareRegion={(regionName) => {
          setShowComparator(true);
          setCompareRequest({ regionName, nonce: Date.now() });
        }}
      />

      {/* SECTION 1: Collapsible Full Regional Summary & Purchasing Power Table */}
      <section className="glass-card section-card" style={{ marginBottom: '28px' }} aria-labelledby="regional-matrix-title">
        <div className="card-header-flex" style={{ marginBottom: showRegionalTable ? '18px' : 0 }}>
          <div>
            <h2 id="regional-matrix-title" className="card-title">
              <Table size={20} className="text-gradient-cyan" aria-hidden="true" />
              All 10 Regions Comparison Chart &amp; Table
            </h2>
            <p className="card-subtitle" style={{ marginBottom: 0 }}>
              Full side-by-side breakdown of vacancies, PAYE/ACC take-home pay, mean rent, and opportunity scores.
            </p>
          </div>

          <button
            type="button"
            className={`nav-tab-btn ${showRegionalTable ? 'active' : ''}`}
            onClick={() => setShowRegionalTable((prev) => !prev)}
            aria-expanded={showRegionalTable}
            style={{ padding: '8px 14px', fontSize: '0.84rem', whiteSpace: 'nowrap' }}
          >
            {showRegionalTable ? (
              <>
                <ChevronUp size={16} aria-hidden="true" />
                Hide full regional table
              </>
            ) : (
              <>
                <ChevronDown size={16} aria-hidden="true" />
                View full regional table (10)
              </>
            )}
          </button>
        </div>

        {showRegionalTable && (
          <>
            <div className="card-header-flex" style={{ marginBottom: '16px' }}>
              <div className="filter-group">
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'flex-end' }}>
              <div>
                <label htmlFor="city-search-input" className="navbar-subtitle" style={{ display: 'block', marginBottom: '4px' }}>Filter City / Region:</label>
                <input 
                  id="city-search-input"
                  type="text" 
                  placeholder="Type city (e.g. Hamilton, Dunedin)…"
                  className="select-control"
                  style={{ width: '220px' }}
                  value={selectedCityFilter}
                  onChange={(e) => setSelectedCityFilter(e.target.value)}
                  aria-label="Filter by specific NZ city or region"
                />
              </div>

              <div>
                <label htmlFor="island-filter-select" className="navbar-subtitle" style={{ display: 'block', marginBottom: '4px' }}>Filter Island:</label>
                <select 
                  id="island-filter-select"
                  className="select-control"
                  value={selectedIsland}
                  onChange={(e) => setSelectedIsland(e.target.value)}
                  aria-label="Filter by Island"
                >
                  <option value="All">All New Zealand (10 Regions)</option>
                  <option value="North Island">North Island Regions</option>
                  <option value="South Island">South Island Regions</option>
                </select>
              </div>

              {/* Take-Home Pay Tax Adjustment Toggle */}
              <div>
                <label className="navbar-subtitle" style={{ display: 'block', marginBottom: '4px' }}>Income Tax Basis:</label>
                <div className="nav-tabs" role="group" aria-label="Tax Basis Mode" style={{ padding: '3px' }}>
                  <button 
                    type="button"
                    className={`nav-tab-btn ${!useTakeHomePay ? 'active' : ''}`}
                    onClick={() => setUseTakeHomePay(false)}
                    style={{ padding: '4px 10px', minHeight: '32px', fontSize: '0.8rem' }}
                  >
                    Gross (Pre-Tax)
                  </button>
                  <button 
                    type="button"
                    className={`nav-tab-btn ${useTakeHomePay ? 'active' : ''}`}
                    onClick={() => setUseTakeHomePay(true)}
                    style={{ padding: '4px 10px', minHeight: '32px', fontSize: '0.8rem' }}
                  >
                    🛡️ Net (PAYE & ACC)
                  </button>
                </div>
              </div>

              {/* Download CSV Button */}
              <DownloadCSVButton 
                data={filteredRegions} 
                filename="nz_regional_purchasing_power_report.csv" 
                label="Export CSV" 
              />
            </div>
          </div>
        </div>

        {filteredRegions.length === 0 ? (
          <div className="no-data-banner" style={{ margin: '24px 0' }}>
            <AlertCircle size={20} aria-hidden="true" />
            <span>No data available for "{debouncedCityFilter}". Try searching a major NZ city name or clear the filter.</span>
          </div>
        ) : (
          <>
            {/* Chart */}
            <div style={{ width: '100%', height: 340, marginBottom: '16px' }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 10, right: 30, left: 0, bottom: 60 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" />
                  <XAxis dataKey="name" stroke="var(--text-muted)" fontSize={11} interval={0} angle={-25} textAnchor="end" />
                  <YAxis yAxisId="left" stroke="#4f46e5" fontSize={11} orientation="left" label={{ value: 'Vacancies / 100k', angle: -90, position: 'insideLeft', fill: '#4f46e5' }} />
                  <YAxis yAxisId="right" stroke="#8b5cf6" fontSize={11} orientation="right" label={{ value: 'Opportunity Score (pts)', angle: 90, position: 'insideRight', fill: '#8b5cf6' }} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'var(--bg-card)', 
                      borderColor: 'var(--border-accent)',
                      borderRadius: '12px',
                      color: 'var(--text-main)' 
                    }} 
                  />
                  <Legend verticalAlign="top" height={36} />
                  <Bar yAxisId="left" dataKey="Vacancies per 100k (Ages 15-64)" fill="#4f46e5" radius={[6, 6, 0, 0]} />
                  <Bar yAxisId="right" dataKey="Opportunity Score (Working-Age)" fill="#8b5cf6" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="data-source-caption" style={{ marginBottom: '24px' }}>
              <Database size={14} aria-hidden="true" />
              <span>Data Sources: MBIE Jobs Online, Stats NZ Income Census, Stats NZ Mean Rent (2026) & Working-Age Population</span>
            </div>

            {/* Sortable Regional Data Table */}
            <div className="custom-table-container">
              <table className="custom-table" aria-label="Regional Purchasing Power Data Table">
                <thead>
                  <tr>
                    <th scope="col" role="button" tabIndex={0} style={{ cursor: 'pointer' }} onClick={() => handleSort('region_name')} onKeyDown={(e) => onKeyDown(e, 'region_name')}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                        Region Name
                        <InfoTip text="One of MBIE's 10 grouped New Zealand labour market regions." label="Explain Region Name" />
                        <SortIcon field="region_name" sortField={sortField} sortDirection={sortDirection} />
                      </div>
                    </th>
                    <th scope="col" role="button" tabIndex={0} style={{ cursor: 'pointer' }} onClick={() => handleSort('opportunity_score')} onKeyDown={(e) => onKeyDown(e, 'opportunity_score')}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                        Opportunity Score (0–100)
                        <InfoTip text="Unified 0–100 score: Earnings (30) + After-Rent Cash (35) + Low Unemployment (20) + Hiring Momentum (15). 70+ High Opportunity, 50–69 Balanced, <50 Competitive." label="Explain Regional Opportunity Score" />
                        <SortIcon field="opportunity_score" sortField={sortField} sortDirection={sortDirection} />
                      </div>
                    </th>
                    <th scope="col" role="button" tabIndex={0} style={{ cursor: 'pointer' }} onClick={() => handleSort('working_age_population')} onKeyDown={(e) => onKeyDown(e, 'working_age_population')}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                        Working-Age Pop (15–64)
                        <InfoTip text="Stats NZ Census count of residents aged 15–64, representing the core working-age population." label="Explain Working-Age Population" />
                        <SortIcon field="working_age_population" sortField={sortField} sortDirection={sortDirection} />
                      </div>
                    </th>
                    <th scope="col" role="button" tabIndex={0} style={{ cursor: 'pointer' }} onClick={() => handleSort('vacancies_per_100k')} onKeyDown={(e) => onKeyDown(e, 'vacancies_per_100k')}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                        Vacancies / 100k
                        <InfoTip text="MBIE Vacancy Index divided by regional working-age population (per 100,000 residents)." label="Explain Vacancies per 100k" />
                        <SortIcon field="vacancies_per_100k" sortField={sortField} sortDirection={sortDirection} />
                      </div>
                    </th>
                    <th scope="col" role="button" tabIndex={0} style={{ cursor: 'pointer' }} onClick={() => handleSort('median_weekly_income')} onKeyDown={(e) => onKeyDown(e, 'median_weekly_income')}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                        {useTakeHomePay ? 'Net Take-Home ($/wk)' : 'Median Weekly Wage'}
                        <InfoTip text="Stats NZ regional median weekly wage (gross pre-tax, or net after NZ PAYE tax brackets and 1.60% ACC levy when Net mode is selected)." label="Explain Median Weekly Wage" />
                        <SortIcon field="median_weekly_income" sortField={sortField} sortDirection={sortDirection} />
                      </div>
                    </th>
                    <th scope="col" role="button" tabIndex={0} style={{ cursor: 'pointer' }} onClick={() => handleSort('mean_weekly_rent')} onKeyDown={(e) => onKeyDown(e, 'mean_weekly_rent')}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                        Mean Rent ($/wk)
                        <InfoTip text="Average weekly residential rent from newly lodged MBIE Tenancy Services bonds." label="Explain Mean Weekly Rent" />
                        <SortIcon field="mean_weekly_rent" sortField={sortField} sortDirection={sortDirection} />
                      </div>
                    </th>
                    <th scope="col" role="button" tabIndex={0} style={{ cursor: 'pointer' }} onClick={() => handleSort('net_discretionary_income')} onKeyDown={(e) => onKeyDown(e, 'net_discretionary_income')}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                        {useTakeHomePay ? 'Net Cash (After Tax & Rent)' : 'Gross Cash (After Rent)'}
                        <InfoTip text="Weekly wage minus mean weekly rent—shows how much cash remains each week after housing costs." label="Explain Cash After Rent" />
                        <SortIcon field="net_discretionary_income" sortField={sortField} sortDirection={sortDirection} />
                      </div>
                    </th>
                    <th scope="col" role="button" tabIndex={0} style={{ cursor: 'pointer' }} onClick={() => handleSort('purchasing_power_index')} onKeyDown={(e) => onKeyDown(e, 'purchasing_power_index')}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                        Real Purchasing Power
                        <InfoTip text="Index comparing regional after-rent cash against an $800/wk baseline: (After-Rent Cash ÷ $800) × 100." label="Explain Real Purchasing Power" />
                        <SortIcon field="purchasing_power_index" sortField={sortField} sortDirection={sortDirection} />
                      </div>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {filteredRegions.map((region) => {
                    const pay = calculateNZTakeHomePay((region.median_weekly_income || 0) * 52);
                    const displayWage = useTakeHomePay ? pay.weeklyNet : region.median_weekly_income;
                    const displayNet = useTakeHomePay 
                      ? (pay.weeklyNet - (region.mean_weekly_rent || 0)) 
                      : region.net_discretionary_income;
                    const oppBadge = getOpportunityBadge(region.opportunity_score);

                    return (
                      <tr key={region.region_name}>
                        <td style={{ fontWeight: '700', color: 'var(--text-main)' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <MapPin size={16} color="#4f46e5" aria-hidden="true" />
                            {region.region_name}
                          </div>
                        </td>
                        <td>
                          {region.opportunity_score ? (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '3px', alignItems: 'flex-start' }}>
                              <span className={`badge ${oppBadge.variant} tabular-nums`} style={{ fontWeight: '900', fontSize: '0.85rem' }}>
                                {region.opportunity_score} pts
                              </span>
                              <span style={{ fontSize: '0.72rem', color: oppBadge.iconColor, fontWeight: '700' }}>
                                {oppBadge.label}
                              </span>
                            </div>
                          ) : 'N/A'}
                        </td>
                        <td className="tabular-nums">
                          {region.working_age_population ? (
                            <span>{region.working_age_population.toLocaleString()}</span>
                          ) : 'N/A'}
                        </td>
                        <td className="tabular-nums" style={{ fontWeight: '700', color: '#4f46e5' }}>
                          {region.vacancies_per_100k ? `${region.vacancies_per_100k} / 100k` : 'N/A'}
                        </td>
                        <td className="tabular-nums" style={{ fontWeight: '600', color: useTakeHomePay ? '#059669' : 'inherit' }}>
                          {displayWage != null ? `$${Math.round(displayWage).toLocaleString()} / wk` : 'N/A'}
                          {useTakeHomePay && <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', display: 'block' }}>After PAYE/ACC</span>}
                        </td>
                        <td className="tabular-nums" style={{ color: 'var(--accent-rose)', fontWeight: '600' }}>
                          {region.mean_weekly_rent ? `$${region.mean_weekly_rent.toFixed(2)} / wk` : 'N/A'}
                        </td>
                        <td className="tabular-nums" style={{ fontWeight: '700', color: '#059669' }}>
                          {displayNet != null ? `$${displayNet.toFixed(2)} / wk` : 'N/A'}
                        </td>
                        <td>
                          {region.purchasing_power_index ? (
                            <span className="badge badge-emerald tabular-nums" style={{ fontWeight: '800' }}>
                              {region.purchasing_power_index} pts
                            </span>
                          ) : 'N/A'}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </>
        )}
          </>
        )}
      </section>

      {/* Collapsible Head-to-Head City Relocation Comparator */}
      <section className="glass-card section-card" style={{ marginBottom: '28px' }} aria-label="Regional Relocation Comparator Toggle">
        <div className="card-header-flex" style={{ marginBottom: showComparator ? '18px' : 0 }}>
          <div>
            <h2 className="card-title">
              <Zap size={20} className="text-gradient" aria-hidden="true" />
              Head-to-Head Regional Relocation Comparator
            </h2>
            <p className="card-subtitle" style={{ marginBottom: 0 }}>
              Compare take-home pay, rent burden, and discretionary cash between any two NZ regions side-by-side.
            </p>
          </div>
          <button
            type="button"
            className={`nav-tab-btn ${showComparator ? 'active' : ''}`}
            onClick={() => setShowComparator((prev) => !prev)}
            aria-expanded={showComparator}
            style={{ padding: '8px 14px', fontSize: '0.84rem', whiteSpace: 'nowrap' }}
          >
            {showComparator ? (
              <>
                <ChevronUp size={16} aria-hidden="true" />
                Hide comparator
              </>
            ) : (
              <>
                <ChevronDown size={16} aria-hidden="true" />
                Compare two regions
              </>
            )}
          </button>
        </div>

        {showComparator && (
          <div style={{ marginTop: '12px' }}>
            <CityComparisonWidget
              regions={regionalData.regions}
              externalCompareRequest={compareRequest}
              embedded
            />
          </div>
        )}
      </section>

      {/* SECTION 2: City x Industry Vacancy Breakdown Matrix */}
      <CityIndustryTable 
        cityIndustryMatrix={cityIndustryMatrix} 
        allIndustries={allIndustries} 
        matrixRegion={matrixRegion}
        setMatrixRegion={setMatrixRegion}
        matrixIndustry={matrixIndustry}
        setMatrixIndustry={setMatrixIndustry}
        selectedCityFilter={selectedCityFilter}
        setSelectedCityFilter={setSelectedCityFilter}
        matrixSortField={matrixSortField}
        matrixSortDirection={matrixSortDirection}
        handleMatrixSort={handleMatrixSort}
        onMatrixKeyDown={onMatrixKeyDown}
      />

      {/* Collapsible Opportunity Score & Rent Methodology Card */}
      <section className="glass-card section-card col-12" style={{ marginTop: '28px' }} aria-labelledby="opportunity-formula-title">
        <div className="card-header-flex" style={{ marginBottom: showFormulaCard ? '16px' : 0 }}>
          <div>
            <h3 id="opportunity-formula-title" className="card-title" style={{ color: 'var(--text-main)' }}>
              <Calculator size={20} className="text-gradient" aria-hidden="true" />
              How Regional &amp; Industry Scores Are Calculated
            </h3>
            <p className="card-subtitle" style={{ marginBottom: 0 }}>
              Transparent formulas for our unified 0–100 Opportunity Score and rent-adjusted Purchasing Power.
            </p>
          </div>
          <button
            type="button"
            className={`nav-tab-btn ${showFormulaCard ? 'active' : ''}`}
            onClick={() => setShowFormulaCard((prev) => !prev)}
            aria-expanded={showFormulaCard}
            style={{ padding: '8px 14px', fontSize: '0.84rem', whiteSpace: 'nowrap' }}
          >
            {showFormulaCard ? (
              <>
                <ChevronUp size={16} aria-hidden="true" />
                Hide methodology
              </>
            ) : (
              <>
                <ChevronDown size={16} aria-hidden="true" />
                View formulas
              </>
            )}
          </button>
        </div>

        {showFormulaCard && (
        <div className="section-grid" style={{ marginBottom: 0, marginTop: '14px' }}>
          <div className="col-6">
            <h4 style={{ fontSize: '1rem', fontWeight: '700', color: 'var(--text-main)', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Home size={16} color="#059669" aria-hidden="true" />
              1. Rent-Adjusted Real Purchasing Power:
            </h4>
            <div className="tabular-nums" style={{ fontFamily: 'monospace', fontSize: '0.85rem', color: 'var(--primary)', background: 'var(--table-header-bg)', padding: '8px 12px', borderRadius: '6px', marginBottom: '8px' }}>
              Net Discretionary = Median Weekly Wage - Mean Rent ($/wk)
            </div>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: '1.5' }}>
              Wellington ($1,496/wk wage, $553 rent) leads in net cash ($943/wk), while Canterbury ($1,343/wk wage, $519 rent) balances strong cash retention ($824/wk) with low unemployment (4.7%).
            </p>
          </div>

          <div className="col-6">
            <h4 style={{ fontSize: '1rem', fontWeight: '700', color: 'var(--text-main)', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <UserCheck size={16} color="#4f46e5" aria-hidden="true" />
              2. Unified 0–100 Opportunity Score:
            </h4>
            <div className="tabular-nums" style={{ fontFamily: 'monospace', fontSize: '0.85rem', color: 'var(--primary)', background: 'var(--table-header-bg)', padding: '8px 12px', borderRadius: '6px', marginBottom: '8px' }}>
              Regional (0–100) = Earnings (30) + After-Rent Cash (35) + Low Unemployment (20) + Hiring Momentum (15)
            </div>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: '1.5' }}>
              Every Opportunity Score across Regions, Sectors, and Occupations is calibrated to a single <strong>0–100 scale</strong> (70+ High Opportunity, 50–69 Balanced Market, &lt;50 Competitive) so scores are comparable across every tab without small-region distortion.
            </p>
          </div>
        </div>
        )}
      </section>
    </div>
  );
}
