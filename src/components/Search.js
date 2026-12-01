import * as React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '@mui/material/Button';
import Cards from './Cards';
import { EmptyState } from './CartCard';

export function SearchResults({ query, results }) {
  const navigate = useNavigate();
  const q = query.trim();

  return (
    <div className="page container">
      <div className="page-head">
        <div>
          <h1 className="page-title">{q ? <>Results for “{q}”</> : 'Search'}</h1>
          {q && (
            <p className="muted">
              {results.length} dessert{results.length === 1 ? '' : 's'} found
            </p>
          )}
        </div>
      </div>

      {!q ? (
        <EmptyState title="What are you craving?" text="Search by dessert name or category, like “jamun” or “brownies”." />
      ) : results.length === 0 ? (
        <EmptyState
          title="No matches"
          text="Try a different name or browse the full menu."
          action={
            <Button variant="outlined" onClick={() => navigate('/menu')}>
              Browse menu
            </Button>
          }
        />
      ) : (
        <div className="dish-grid">
          {results.map((item) => (
            <Cards key={item.id ?? item.name} homemenu={item} />
          ))}
        </div>
      )}
    </div>
  );
}
