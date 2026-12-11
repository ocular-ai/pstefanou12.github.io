/**
 * @fileoverview The estimates a fitted model exposes, each read at every
 * iterate delphi.ai reports (its `constants.Estimator`).
 * Copyright 2026 Delphi Tech. All Rights Reserved.
 * Author: pstefanou12@
 */

import {Table} from 'ocular-components';

import {MANIFEST} from '../../api';

/** Props of EstimateList. */
export interface EstimateListProps {
  /** Estimate names, such as "rate_". */
  estimates: readonly string[];
}

/** A row per iterate, a column per estimate: `avg_rate_`, `ema_rate_`, ... */
export function EstimateList({estimates}: EstimateListProps) {
  return (
    <Table className="api-table estimates">
      <thead>
        <tr>
          <th>Iterate</th>
          {estimates.map(estimate => (
            <th key={estimate}>
              <code>{estimate}</code>
            </th>
          ))}
          <th>Meaning</th>
        </tr>
      </thead>
      <tbody>
        {MANIFEST.estimators.map(estimator => (
          <tr key={estimator.name}>
            <td>
              <code>{estimator.name}_</code>
            </td>
            {estimates.map(estimate => (
              <td key={estimate}>
                <code className="api-name">
                  {estimator.name}_{estimate}
                </code>
              </td>
            ))}
            <td>{estimator.description}</td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
}
