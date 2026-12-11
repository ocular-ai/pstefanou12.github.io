/**
 * @fileoverview A runnable example for each class page without one in its
 * MDX, by class name. Each was run against the delphi.ai commit in
 * generated/source_ref.ts and recovers its parameters.
 * Copyright 2026 Delphi Tech. All Rights Reserved.
 * Author: pstefanou12@
 */

/** Python source of each class's example, by class name. */
export const EXAMPLES: Readonly<Record<string, string>> = {
  TruncatedBeta: `import torch as ch
import torch.distributions as D

from delphi.distributions.truncated import truncated_beta

ch.manual_seed(0)


def phi(x):
    """The truncation set: which points are observed."""
    return x[:, 0] > 0.3


# A sample from Beta(2, 5), observed only inside phi.
population = D.Beta(ch.tensor([2.0]), ch.tensor([5.0])).sample([20000])
S = population[phi(population)][:5000]

model = truncated_beta.TruncatedBeta(phi)
model.fit(S)
print(model.avg_concentration0_)
print(model.avg_concentration1_)

# Unknown truncation: pass None for phi, and the set is first learned
# from S by the positive-unlabeled reduction (the default);
# hyperparameters={"truncation_set_learner": "constrained"} learns it
# by Constrained Regression instead.
unknown = truncated_beta.TruncatedBeta(None)
unknown.fit(S)
print(unknown.avg_concentration0_)
print(unknown.avg_concentration1_)
`,
  TruncatedBetaPrime: `import torch as ch

from delphi.distributions.truncated import truncated_beta_prime
from delphi.probability.exponential_family import beta_prime

ch.manual_seed(0)


def phi(x):
    """The truncation set: which points are observed."""
    return x[:, 0] > 0.5


# A sample from BetaPrime(2, 4), observed only inside phi.
population = beta_prime.BetaPrime(beta_prime.BetaPrime.to_natural(ch.tensor([2.0, 4.0])), 1).sample([20000])
S = population[phi(population)][:5000]

model = truncated_beta_prime.TruncatedBetaPrime(phi)
model.fit(S)
print(model.avg_concentration0_)
print(model.avg_concentration1_)

# Unknown truncation: pass None for phi, and the set is first learned
# from S by the positive-unlabeled reduction (the default);
# hyperparameters={"truncation_set_learner": "constrained"} learns it
# by Constrained Regression instead.
unknown = truncated_beta_prime.TruncatedBetaPrime(None)
unknown.fit(S)
print(unknown.avg_concentration0_)
print(unknown.avg_concentration1_)
`,
  TruncatedBinomial: `import torch as ch
import torch.distributions as D

from delphi.distributions.truncated import truncated_binomial

ch.manual_seed(0)


def phi(x):
    """The truncation set: which points are observed."""
    return x[:, 0] >= 3


# A sample from Binomial(10, 0.3), observed only inside phi.
population = D.Binomial(10, ch.tensor([0.3])).sample([20000])
S = population[phi(population)][:5000]

model = truncated_binomial.TruncatedBinomial(phi, total_count=10)
model.fit(S)
print(model.avg_probs_)

# Unknown truncation: pass None for phi, and the set is first learned
# from S by the positive-unlabeled reduction (the default);
# hyperparameters={"truncation_set_learner": "constrained"} learns it
# by Constrained Regression instead.
unknown = truncated_binomial.TruncatedBinomial(None, total_count=10)
unknown.fit(S)
print(unknown.avg_probs_)
`,
  TruncatedBooleanProduct: `import torch as ch
import torch.distributions as D

from delphi.distributions.truncated import truncated_boolean_product

ch.manual_seed(0)


def phi(x):
    """The truncation set: which points are observed."""
    return x.sum(-1) >= 1


# A sample from independent Bernoulli(0.3), Bernoulli(0.6), observed only inside phi.
population = D.Bernoulli(ch.tensor([0.3, 0.6])).sample([20000])
S = population[phi(population)][:5000]

model = truncated_boolean_product.TruncatedBooleanProduct(phi)
model.fit(S)
print(model.avg_probs_)

# Unknown truncation: pass None for phi, and the set is first learned
# from S by the positive-unlabeled reduction (the default);
# hyperparameters={"truncation_set_learner": "constrained"} learns it
# by Constrained Regression instead.
# The set is learned at degree 1: its coordinates satisfy x^2 = x, so the
# default degree-4 basis is degenerate on the sample.
# For this family the learned set is still rough: expect the estimates
# to be further off than with a known phi.
unknown = truncated_boolean_product.TruncatedBooleanProduct(None, hyperparameters={"truncation_set_degree": 1})
unknown.fit(S)
print(unknown.avg_probs_)
`,
  TruncatedChi2: `import torch as ch
import torch.distributions as D

from delphi.distributions.truncated import truncated_chi2

ch.manual_seed(0)


def phi(x):
    """The truncation set: which points are observed."""
    return x[:, 0] > 2.0


# A sample from Chi2(4), observed only inside phi.
population = D.Chi2(ch.tensor([4.0])).sample([20000])
S = population[phi(population)][:5000]

model = truncated_chi2.TruncatedChi2(phi)
model.fit(S)
print(model.avg_df_)

# Unknown truncation: pass None for phi, and the set is first learned
# from S by the positive-unlabeled reduction (the default);
# hyperparameters={"truncation_set_learner": "constrained"} learns it
# by Constrained Regression instead.
unknown = truncated_chi2.TruncatedChi2(None)
unknown.fit(S)
print(unknown.avg_df_)
`,
  TruncatedContinuousBernoulli: `import torch as ch
import torch.distributions as D

from delphi.distributions.truncated import truncated_continuous_bernoulli

ch.manual_seed(0)


def phi(x):
    """The truncation set: which points are observed."""
    return x[:, 0] > 0.2


# A sample from ContinuousBernoulli(0.3), observed only inside phi.
population = D.ContinuousBernoulli(ch.tensor([0.3])).sample([20000])
S = population[phi(population)][:5000]

model = truncated_continuous_bernoulli.TruncatedContinuousBernoulli(phi)
model.fit(S)
print(model.avg_probs_)

# Unknown truncation: pass None for phi, and the set is first learned
# from S by the positive-unlabeled reduction (the default);
# hyperparameters={"truncation_set_learner": "constrained"} learns it
# by Constrained Regression instead.
unknown = truncated_continuous_bernoulli.TruncatedContinuousBernoulli(None)
unknown.fit(S)
print(unknown.avg_probs_)
`,
  TruncatedDirichlet: `import torch as ch
import torch.distributions as D

from delphi.distributions.truncated import truncated_dirichlet

ch.manual_seed(0)


def phi(x):
    """The truncation set: which points are observed."""
    return x[:, 0] > 0.2


# A sample from Dirichlet(2, 3, 4), observed only inside phi.
population = D.Dirichlet(ch.tensor([2.0, 3.0, 4.0])).sample([20000])
S = population[phi(population)][:5000]

model = truncated_dirichlet.TruncatedDirichlet(phi)
model.fit(S)
print(model.avg_concentration_)

# Unknown truncation: pass None for phi, and the set is first learned
# from S by the positive-unlabeled reduction (the default);
# hyperparameters={"truncation_set_learner": "constrained"} learns it
# by Constrained Regression instead.
# The set is learned at degree 1: its coordinates sum to one, so the
# default degree-4 basis is degenerate on the sample.
# For this family the learned set is still rough: expect the estimates
# to be further off than with a known phi.
unknown = truncated_dirichlet.TruncatedDirichlet(None, hyperparameters={"truncation_set_degree": 1})
unknown.fit(S)
print(unknown.avg_concentration_)
`,
  TruncatedExponential: `import torch as ch
import torch.distributions as D

from delphi.distributions.truncated import truncated_exponential

ch.manual_seed(0)


def phi(x):
    """The truncation set: which points are observed."""
    return x[:, 0] > 1.0


# A sample from Exponential(1), observed only inside phi.
population = D.Exponential(ch.tensor([1.0])).sample([20000])
S = population[phi(population)][:5000]

model = truncated_exponential.TruncatedExponential(phi)
model.fit(S)
print(model.avg_rate_)

# Unknown truncation: pass None for phi, and the set is first learned
# from S by the positive-unlabeled reduction (the default);
# hyperparameters={"truncation_set_learner": "constrained"} learns it
# by Constrained Regression instead.
unknown = truncated_exponential.TruncatedExponential(None)
unknown.fit(S)
print(unknown.avg_rate_)
`,
  TruncatedGamma: `import torch as ch
import torch.distributions as D

from delphi.distributions.truncated import truncated_gamma

ch.manual_seed(0)


def phi(x):
    """The truncation set: which points are observed."""
    return x[:, 0] > 1.5


# A sample from Gamma(2, 1), with the concentration 2 known, observed only inside phi.
population = D.Gamma(ch.tensor([2.0]), ch.tensor([1.0])).sample([20000])
S = population[phi(population)][:5000]

model = truncated_gamma.TruncatedGamma(phi, concentration=ch.tensor([2.0]))
model.fit(S)
print(model.avg_rate_)

# Unknown truncation: pass None for phi, and the set is first learned
# from S by the positive-unlabeled reduction (the default);
# hyperparameters={"truncation_set_learner": "constrained"} learns it
# by Constrained Regression instead.
unknown = truncated_gamma.TruncatedGamma(None, concentration=ch.tensor([2.0]))
unknown.fit(S)
print(unknown.avg_rate_)
`,
  TruncatedGammaUnknownConcentration: `import torch as ch
import torch.distributions as D

from delphi.distributions.truncated import truncated_gamma_unknown_concentration

ch.manual_seed(0)


def phi(x):
    """The truncation set: which points are observed."""
    return x[:, 0] > 1.0


# A sample from Gamma(2, 1), observed only inside phi.
population = D.Gamma(ch.tensor([2.0]), ch.tensor([1.0])).sample([20000])
S = population[phi(population)][:5000]

model = truncated_gamma_unknown_concentration.TruncatedGammaUnknownConcentration(phi)
model.fit(S)
print(model.avg_concentration_)
print(model.avg_rate_)

# Unknown truncation: pass None for phi, and the set is first learned
# from S by the positive-unlabeled reduction (the default);
# hyperparameters={"truncation_set_learner": "constrained"} learns it
# by Constrained Regression instead.
# For this family the learned set is still rough: expect the estimates
# to be further off than with a known phi.
unknown = truncated_gamma_unknown_concentration.TruncatedGammaUnknownConcentration(None)
unknown.fit(S)
print(unknown.avg_concentration_)
print(unknown.avg_rate_)
`,
  TruncatedGeometric: `import torch as ch
import torch.distributions as D

from delphi.distributions.truncated import truncated_geometric

ch.manual_seed(0)


def phi(x):
    """The truncation set: which points are observed."""
    return x[:, 0] >= 2


# A sample from Geometric(0.3), observed only inside phi.
population = D.Geometric(ch.tensor([0.3])).sample([20000])
S = population[phi(population)][:5000]

model = truncated_geometric.TruncatedGeometric(phi)
model.fit(S)
print(model.avg_probs_)

# Unknown truncation: pass None for phi, and the set is first learned
# from S by the positive-unlabeled reduction (the default);
# hyperparameters={"truncation_set_learner": "constrained"} learns it
# by Constrained Regression instead.
unknown = truncated_geometric.TruncatedGeometric(None)
unknown.fit(S)
print(unknown.avg_probs_)
`,
  TruncatedGumbel: `import torch as ch
import torch.distributions as D

from delphi.distributions.truncated import truncated_gumbel

ch.manual_seed(0)


def phi(x):
    """The truncation set: which points are observed."""
    return x[:, 0] > 0.0


# A sample from Gumbel(0, 1), with the scale 1 known, observed only inside phi.
population = D.Gumbel(ch.tensor([0.0]), ch.tensor([1.0])).sample([20000])
S = population[phi(population)][:5000]

model = truncated_gumbel.TruncatedGumbel(phi, scale=ch.tensor([1.0]))
model.fit(S)
print(model.avg_loc_)

# Unknown truncation: pass None for phi, and the set is first learned
# from S by Constrained Regression; the default learner, "pu", is the
# positive-unlabeled reduction.
# For this family the learned set is still rough: expect the estimates
# to be further off than with a known phi.
unknown = truncated_gumbel.TruncatedGumbel(None, scale=ch.tensor([1.0]), hyperparameters={"truncation_set_learner": "constrained"})
unknown.fit(S)
print(unknown.avg_loc_)
`,
  TruncatedHalfNormal: `import torch as ch
import torch.distributions as D

from delphi.distributions.truncated import truncated_half_normal

ch.manual_seed(0)


def phi(x):
    """The truncation set: which points are observed."""
    return x[:, 0] > 1.0


# A sample from HalfNormal(2), observed only inside phi.
population = D.HalfNormal(ch.tensor([2.0])).sample([20000])
S = population[phi(population)][:5000]

model = truncated_half_normal.TruncatedHalfNormal(phi)
model.fit(S)
print(model.avg_scale_)

# Unknown truncation: pass None for phi, and the set is first learned
# from S by the positive-unlabeled reduction (the default);
# hyperparameters={"truncation_set_learner": "constrained"} learns it
# by Constrained Regression instead.
unknown = truncated_half_normal.TruncatedHalfNormal(None)
unknown.fit(S)
print(unknown.avg_scale_)
`,
  TruncatedInverseGamma: `import torch as ch
import torch.distributions as D

from delphi.distributions.truncated import truncated_inverse_gamma

ch.manual_seed(0)


def phi(x):
    """The truncation set: which points are observed."""
    return x[:, 0] > 0.8


# A sample from InverseGamma(3, 2), with the concentration 3 known, observed only inside phi.
population = D.InverseGamma(ch.tensor([3.0]), ch.tensor([2.0])).sample([20000])
S = population[phi(population)][:1000]

model = truncated_inverse_gamma.TruncatedInverseGamma(phi, concentration=ch.tensor([3.0]))
model.fit(S)
print(model.avg_rate_)

# Unknown truncation: pass None for phi, and the set is first learned
# from S by the positive-unlabeled reduction (the default);
# hyperparameters={"truncation_set_learner": "constrained"} learns it
# by Constrained Regression instead.
unknown = truncated_inverse_gamma.TruncatedInverseGamma(None, concentration=ch.tensor([3.0]))
unknown.fit(S)
print(unknown.avg_rate_)
`,
  TruncatedInverseGammaUnknownConcentration: `import torch as ch
import torch.distributions as D

from delphi.distributions.truncated import truncated_inverse_gamma_unknown_concentration

ch.manual_seed(0)


def phi(x):
    """The truncation set: which points are observed."""
    return x[:, 0] > 0.8


# A sample from InverseGamma(3, 2), observed only inside phi.
population = D.InverseGamma(ch.tensor([3.0]), ch.tensor([2.0])).sample([20000])
S = population[phi(population)][:5000]

model = truncated_inverse_gamma_unknown_concentration.TruncatedInverseGammaUnknownConcentration(phi)
model.fit(S)
print(model.avg_concentration_)
print(model.avg_rate_)

# Unknown truncation: pass None for phi, and the set is first learned
# from S by the positive-unlabeled reduction (the default);
# hyperparameters={"truncation_set_learner": "constrained"} learns it
# by Constrained Regression instead.
# For this family the learned set is still rough: expect the estimates
# to be further off than with a known phi.
unknown = truncated_inverse_gamma_unknown_concentration.TruncatedInverseGammaUnknownConcentration(None)
unknown.fit(S)
print(unknown.avg_concentration_)
print(unknown.avg_rate_)
`,
  TruncatedInverseGaussian: `import torch as ch

from delphi.distributions.truncated import truncated_inverse_gaussian
from delphi.probability.exponential_family import inverse_gaussian

ch.manual_seed(0)


def phi(x):
    """The truncation set: which points are observed."""
    return x[:, 0] > 1.0


# A sample from InverseGaussian(1, 2), observed only inside phi.
population = inverse_gaussian.InverseGaussian(inverse_gaussian.InverseGaussian.to_natural(ch.tensor([1.0, 2.0])), 1).sample([20000])
S = population[phi(population)][:1000]

model = truncated_inverse_gaussian.TruncatedInverseGaussian(phi)
model.fit(S)
print(model.avg_concentration_)
print(model.avg_loc_)

# Unknown truncation: pass None for phi, and the set is first learned
# from S by the positive-unlabeled reduction (the default);
# hyperparameters={"truncation_set_learner": "constrained"} learns it
# by Constrained Regression instead.
unknown = truncated_inverse_gaussian.TruncatedInverseGaussian(None)
unknown.fit(S)
print(unknown.avg_concentration_)
print(unknown.avg_loc_)
`,
  TruncatedInverseWishart: `import torch as ch

from delphi.distributions.truncated import truncated_inverse_wishart
from delphi.probability.exponential_family import inverse_wishart

ch.manual_seed(0)


def phi(x):
    """The truncation set: which points are observed."""
    return x[:, 0] > 0.15


# A sample from InverseWishart(6, I), as vech rows, observed only inside phi.
population = inverse_wishart.InverseWishart(inverse_wishart.InverseWishart.to_natural(ch.tensor([6.0, 1.0, 0.0, 1.0])), 3).sample([20000])
S = population[phi(population)][:1000]

model = truncated_inverse_wishart.TruncatedInverseWishart(phi)
model.fit(S)
print(model.avg_df_)
print(model.avg_scale_)

# Unknown truncation: pass None for phi, and the set is first learned
# from S by the positive-unlabeled reduction (the default);
# hyperparameters={"truncation_set_learner": "constrained"} learns it
# by Constrained Regression instead.
unknown = truncated_inverse_wishart.TruncatedInverseWishart(None)
unknown.fit(S)
print(unknown.avg_df_)
print(unknown.avg_scale_)
`,
  TruncatedLaplace: `import torch as ch
import torch.distributions as D

from delphi.distributions.truncated import truncated_laplace

ch.manual_seed(0)


def phi(x):
    """The truncation set: which points are observed."""
    return x[:, 0] > -0.5


# A sample from Laplace(0, 1), with the loc 0 known, observed only inside phi.
population = D.Laplace(ch.tensor([0.0]), ch.tensor([1.0])).sample([20000])
S = population[phi(population)][:5000]

model = truncated_laplace.TruncatedLaplace(phi, loc=ch.tensor([0.0]))
model.fit(S)
print(model.avg_scale_)

# Unknown truncation: pass None for phi, and the set is first learned
# from S by Constrained Regression; the default learner, "pu", is the
# positive-unlabeled reduction.
unknown = truncated_laplace.TruncatedLaplace(None, loc=ch.tensor([0.0]), hyperparameters={"truncation_set_learner": "constrained"})
unknown.fit(S)
print(unknown.avg_scale_)
`,
  TruncatedLevy: `import torch as ch

from delphi.distributions.truncated import truncated_levy
from delphi.probability.exponential_family import levy

ch.manual_seed(0)


def phi(x):
    """The truncation set: which points are observed."""
    return x[:, 0] < 4.0


# A sample from Levy(0, 1), with the loc 0 known, observed only inside phi.
population = levy.Levy(0.0, levy.Levy.to_natural(ch.tensor([1.0])), 1).sample([20000])
S = population[phi(population)][:5000]

model = truncated_levy.TruncatedLevy(phi, loc=ch.tensor([0.0]))
model.fit(S)
print(model.avg_scale_)

# Unknown truncation: pass None for phi, and the set is first learned
# from S by the positive-unlabeled reduction (the default);
# hyperparameters={"truncation_set_learner": "constrained"} learns it
# by Constrained Regression instead.
unknown = truncated_levy.TruncatedLevy(None, loc=ch.tensor([0.0]))
unknown.fit(S)
print(unknown.avg_scale_)
`,
  TruncatedLogNormal: `import torch as ch
import torch.distributions as D

from delphi.distributions.truncated import truncated_log_normal

ch.manual_seed(0)


def phi(x):
    """The truncation set: which points are observed."""
    return x[:, 0] > 1.0


# A sample from LogNormal(0, 0.5), observed only inside phi.
population = D.LogNormal(ch.tensor([0.0]), ch.tensor([0.5])).sample([20000])
S = population[phi(population)][:5000]

model = truncated_log_normal.TruncatedLogNormal(phi)
model.fit(S)
print(model.avg_loc_)
print(model.avg_scale_)

# Unknown truncation: pass None for phi, and the set is first learned
# from S by the positive-unlabeled reduction (the default);
# hyperparameters={"truncation_set_learner": "constrained"} learns it
# by Constrained Regression instead.
unknown = truncated_log_normal.TruncatedLogNormal(None)
unknown.fit(S)
print(unknown.avg_loc_)
print(unknown.avg_scale_)
`,
  TruncatedLogarithmic: `import torch as ch

from delphi.distributions.truncated import truncated_logarithmic
from delphi.probability.exponential_family import logarithmic

ch.manual_seed(0)


def phi(x):
    """The truncation set: which points are observed."""
    return x[:, 0] > 2


# A sample from Logarithmic(0.9), observed only inside phi.
population = logarithmic.Logarithmic(logarithmic.Logarithmic.to_natural(ch.tensor([0.9])), 1).sample([20000])
S = population[phi(population)][:5000]

model = truncated_logarithmic.TruncatedLogarithmic(phi)
model.fit(S)
print(model.avg_probs_)

# Unknown truncation: pass None for phi, and the set is first learned
# from S by the positive-unlabeled reduction (the default);
# hyperparameters={"truncation_set_learner": "constrained"} learns it
# by Constrained Regression instead.
unknown = truncated_logarithmic.TruncatedLogarithmic(None)
unknown.fit(S)
print(unknown.avg_probs_)
`,
  TruncatedMaxwell: `import torch as ch

from delphi.distributions.truncated import truncated_maxwell
from delphi.probability.exponential_family import maxwell

ch.manual_seed(0)


def phi(x):
    """The truncation set: which points are observed."""
    return x[:, 0] > 2.0


# A sample from Maxwell(1.5), observed only inside phi.
population = maxwell.Maxwell(maxwell.Maxwell.to_natural(ch.tensor([1.5])), 1).sample([20000])
S = population[phi(population)][:5000]

model = truncated_maxwell.TruncatedMaxwell(phi)
model.fit(S)
print(model.avg_scale_)

# Unknown truncation: pass None for phi, and the set is first learned
# from S by the positive-unlabeled reduction (the default);
# hyperparameters={"truncation_set_learner": "constrained"} learns it
# by Constrained Regression instead.
unknown = truncated_maxwell.TruncatedMaxwell(None)
unknown.fit(S)
print(unknown.avg_scale_)
`,
  TruncatedMultinomial: `import torch as ch
import torch.distributions as D

from delphi.distributions.truncated import truncated_multinomial

ch.manual_seed(0)


def phi(x):
    """The truncation set: which points are observed."""
    return x[:, 0] >= 3


# A sample from Multinomial(10, (0.2, 0.3, 0.5)), observed only inside phi.
population = D.Multinomial(10, ch.tensor([0.2, 0.3, 0.5])).sample([20000])
S = population[phi(population)][:5000]

model = truncated_multinomial.TruncatedMultinomial(phi, total_count=10)
model.fit(S)
print(model.avg_probs_)

# Unknown truncation (phi=None) does not work for this family yet:
# its counts sum to total_count, so every polynomial basis is degenerate on the sample.
`,
  TruncatedNegativeBinomial: `import torch as ch
import torch.distributions as D

from delphi.distributions.truncated import truncated_negative_binomial

ch.manual_seed(0)


def phi(x):
    """The truncation set: which points are observed."""
    return x[:, 0] >= 3


# A sample from NegativeBinomial(5, 0.4), observed only inside phi.
population = D.NegativeBinomial(ch.tensor([5.0]), ch.tensor([0.4])).sample([20000])
S = population[phi(population)][:5000]

model = truncated_negative_binomial.TruncatedNegativeBinomial(phi, total_count=ch.tensor([5.0]))
model.fit(S)
print(model.avg_probs_)

# Unknown truncation: pass None for phi, and the set is first learned
# from S by the positive-unlabeled reduction (the default);
# hyperparameters={"truncation_set_learner": "constrained"} learns it
# by Constrained Regression instead.
unknown = truncated_negative_binomial.TruncatedNegativeBinomial(None, total_count=ch.tensor([5.0]))
unknown.fit(S)
print(unknown.avg_probs_)
`,
  TruncatedNormalKnownVariance: `import torch as ch
import torch.distributions as D

from delphi.distributions.truncated import truncated_normal_known_variance

ch.manual_seed(0)


def phi(x):
    """The truncation set: which points are observed."""
    return x[:, 0] > 0.5


# A sample from Normal(0, 1), with the variance 1 known, observed only inside phi.
population = D.Normal(ch.tensor([0.0]), ch.tensor([1.0])).sample([20000])
S = population[phi(population)][:5000]

model = truncated_normal_known_variance.TruncatedNormalKnownVariance(phi, covariance_matrix=ch.eye(1))
model.fit(S)
print(model.avg_loc_)

# Unknown truncation: pass None for phi, and the set is first learned
# from S by Constrained Regression; the default learner, "pu", is the
# positive-unlabeled reduction.
unknown = truncated_normal_known_variance.TruncatedNormalKnownVariance(None, covariance_matrix=ch.eye(1), hyperparameters={"truncation_set_learner": "constrained"})
unknown.fit(S)
print(unknown.avg_loc_)
`,
  TruncatedPareto: `import torch as ch
import torch.distributions as D

from delphi.distributions.truncated import truncated_pareto

ch.manual_seed(0)


def phi(x):
    """The truncation set: which points are observed."""
    return x[:, 0] > 1.2


# A sample from Pareto(1, 3), with the scale 1 known, observed only inside phi.
population = D.Pareto(ch.tensor([1.0]), ch.tensor([3.0])).sample([20000])
S = population[phi(population)][:5000]

model = truncated_pareto.TruncatedPareto(phi, scale=ch.tensor([1.0]))
model.fit(S)
print(model.avg_alpha_)

# Unknown truncation: pass None for phi, and the set is first learned
# from S by the positive-unlabeled reduction (the default);
# hyperparameters={"truncation_set_learner": "constrained"} learns it
# by Constrained Regression instead.
unknown = truncated_pareto.TruncatedPareto(None, scale=ch.tensor([1.0]))
unknown.fit(S)
print(unknown.avg_alpha_)
`,
  TruncatedPoisson: `import torch as ch
import torch.distributions as D

from delphi.distributions.truncated import truncated_poisson

ch.manual_seed(0)


def phi(x):
    """The truncation set: which points are observed."""
    return x[:, 0] >= 3


# A sample from Poisson(3), observed only inside phi.
population = D.Poisson(ch.tensor([3.0])).sample([20000])
S = population[phi(population)][:5000]

model = truncated_poisson.TruncatedPoisson(phi)
model.fit(S)
print(model.avg_rate_)

# Unknown truncation: pass None for phi, and the set is first learned
# from S by the positive-unlabeled reduction (the default);
# hyperparameters={"truncation_set_learner": "constrained"} learns it
# by Constrained Regression instead.
unknown = truncated_poisson.TruncatedPoisson(None)
unknown.fit(S)
print(unknown.avg_rate_)
`,
  TruncatedRayleigh: `import torch as ch

from delphi.distributions.truncated import truncated_rayleigh
from delphi.probability.exponential_family import rayleigh

ch.manual_seed(0)


def phi(x):
    """The truncation set: which points are observed."""
    return x[:, 0] > 2.0


# A sample from Rayleigh(1.5), observed only inside phi.
population = rayleigh.Rayleigh(rayleigh.Rayleigh.to_natural(ch.tensor([1.5])), 1).sample([20000])
S = population[phi(population)][:5000]

model = truncated_rayleigh.TruncatedRayleigh(phi)
model.fit(S)
print(model.avg_scale_)

# Unknown truncation: pass None for phi, and the set is first learned
# from S by the positive-unlabeled reduction (the default);
# hyperparameters={"truncation_set_learner": "constrained"} learns it
# by Constrained Regression instead.
unknown = truncated_rayleigh.TruncatedRayleigh(None)
unknown.fit(S)
print(unknown.avg_scale_)
`,
  TruncatedVonMises: `import torch as ch
import torch.distributions as D

from delphi.distributions.truncated import truncated_von_mises

ch.manual_seed(0)


def phi(x):
    """The truncation set: which points are observed."""
    return x[:, 0] > 0.3


# A sample from VonMises(0, 2), observed only inside phi.
population = D.VonMises(ch.tensor([0.0]), ch.tensor([2.0])).sample([20000])
S = population[phi(population)][:5000]

model = truncated_von_mises.TruncatedVonMises(phi)
model.fit(S)
print(model.avg_concentration_)
print(model.avg_loc_)

# Unknown truncation: pass None for phi, and the set is first learned
# from S by the positive-unlabeled reduction (the default);
# hyperparameters={"truncation_set_learner": "constrained"} learns it
# by Constrained Regression instead.
unknown = truncated_von_mises.TruncatedVonMises(None)
unknown.fit(S)
print(unknown.avg_concentration_)
print(unknown.avg_loc_)
`,
  TruncatedWeibull: `import torch as ch
import torch.distributions as D

from delphi.distributions.truncated import truncated_weibull

ch.manual_seed(0)


def phi(x):
    """The truncation set: which points are observed."""
    return x[:, 0] > 0.5


# A sample from Weibull(1, 2), with the concentration 2 known, observed only inside phi.
population = D.Weibull(ch.tensor([1.0]), ch.tensor([2.0])).sample([20000])
S = population[phi(population)][:5000]

model = truncated_weibull.TruncatedWeibull(phi, concentration=ch.tensor([2.0]))
model.fit(S)
print(model.avg_scale_)

# Unknown truncation: pass None for phi, and the set is first learned
# from S by the positive-unlabeled reduction (the default);
# hyperparameters={"truncation_set_learner": "constrained"} learns it
# by Constrained Regression instead.
unknown = truncated_weibull.TruncatedWeibull(None, concentration=ch.tensor([2.0]))
unknown.fit(S)
print(unknown.avg_scale_)
`,
  TruncatedWishart: `import torch as ch

from delphi.distributions.truncated import truncated_wishart
from delphi.probability.exponential_family import wishart

ch.manual_seed(0)


def phi(x):
    """The truncation set: which points are observed."""
    return x[:, 0] > 3.0


# A sample from Wishart(5, I), as vech rows, observed only inside phi.
population = wishart.Wishart(wishart.Wishart.to_natural(ch.tensor([5.0, 1.0, 0.0, 1.0])), 3).sample([20000])
S = population[phi(population)][:5000]

model = truncated_wishart.TruncatedWishart(phi)
model.fit(S)
print(model.avg_covariance_matrix_)
print(model.avg_df_)

# Unknown truncation: pass None for phi, and the set is first learned
# from S by the positive-unlabeled reduction (the default);
# hyperparameters={"truncation_set_learner": "constrained"} learns it
# by Constrained Regression instead.
unknown = truncated_wishart.TruncatedWishart(None)
unknown.fit(S)
print(unknown.avg_covariance_matrix_)
print(unknown.avg_df_)
`,
  ConstrainedRegression: `import torch as ch

from delphi.learning import constrained_regression
from delphi.torchnomials import hermite

ch.manual_seed(0)

# Positives: standard normal points inside the unit disk. Reference: all of
# the standard normal, inside the disk or not.
points = ch.randn(20000, 2)
positive = points[points.norm(dim=1) < 1.0][:2000]
reference = ch.randn(4000, 2)

# Regress over a degree-4 Hermite basis of the points.
basis = hermite.Hermite(4, 2, prob=True, norm=True)
regression = constrained_regression.ConstrainedRegression(
    hyperparameters={"rho": 1e-2}
).fit(basis.basis(positive), basis.basis(reference))

# The learned set {p >= 1 - sqrt(rho)} holds nearly every positive.
scores = basis.basis(positive) @ regression.coef_
print((scores >= 1 - 0.1).float().mean())
print(regression.shortfall_)  # at most rho
`,
  ConstrainedRegressionSet: `import torch as ch
import torch.distributions as D

from delphi.pu_learning import constrained_regression_set
from delphi.torchnomials import hermite

ch.manual_seed(0)

# Positives: standard normal points in the half plane x_1 > 0.5.
points = ch.randn(20000, 2)
positive = points[points[:, 0] > 0.5][:2000]

# A reference that can be sampled, with support covering the set.
reference = D.MultivariateNormal(ch.zeros(2), ch.eye(2))

basis = hermite.Hermite(4, 2, prob=True, norm=True)
phi = constrained_regression_set.ConstrainedRegressionSet(basis).fit(
    positive, [reference]
)

test = ch.randn(5000, 2)
print((phi(test) == (test[:, 0] > 0.5)).float().mean())  # agreement with the truth
`,
  Hermite: `import torch as ch

from delphi.torchnomials import hermite

ch.manual_seed(0)

# Probabilist Hermite polynomials, orthonormal under N(0, I), in 2 variables.
poly = hermite.Hermite(degree=6, dims=2, prob=True, norm=True)
print(poly.num_terms)  # C(6 + 2, 2) = 28

# Fitting to samples from N(0.5, I) expands its density ratio to N(0, I).
samples = ch.randn(50000, 2) + 0.5
poly.fit(samples)
print(poly(ch.tensor([[0.5, 0.5], [-2.0, -2.0]])))  # large, then small
`,
  Identity: `import torch as ch

from delphi import oracle

# Nothing is truncated: every point is inside.
phi = oracle.Identity()
print(phi(ch.randn(4, 2)))  # all True
`,
  Intersection: `import torch as ch

from delphi import oracle


def right(x):
    return x[:, 0] > 0


def upper(x):
    return x[:, 1] > 0


# Observed only in the first quadrant: both sets at once.
phi = oracle.Intersection([right, upper])
print(phi(ch.tensor([[1.0, 1.0], [1.0, -1.0]])))  # [True, False]
`,
  L1Regression: `import torch as ch

from delphi.learning import l1_regression

ch.manual_seed(0)

# y = 2 x_1 - x_2, with heavy-tailed noise that would pull least squares.
X = ch.randn(2000, 2)
y = X @ ch.tensor([2.0, -1.0]) + ch.distributions.Cauchy(0.0, 0.1).sample([2000])

regression = l1_regression.L1Regression().fit(X, y)
print(regression.coef_)  # close to [2, -1]
print(regression.gap_)  # the certified relative duality gap

# The 90th percentile instead of the median: a level per row.
upper = l1_regression.L1Regression().fit(X, y, quantiles=ch.full((2000,), 0.9))
print(upper.coef_)
`,
  Laguerre: `import torch as ch

from delphi.torchnomials import laguerre

ch.manual_seed(0)

# Laguerre polynomials, orthonormal under Exp(1), in one variable.
poly = laguerre.Laguerre(degree=8, norm=True)

# Fitting to Exp(2) samples expands their density ratio to Exp(1).
samples = ch.distributions.Exponential(2.0).sample([50000])
poly.fit(samples)
print(poly(ch.tensor([0.1, 3.0])))  # above 1, then below
`,
  Lasso: `import torch as ch

from delphi.stats.linear import lasso

ch.manual_seed(0)

# Ten features, only two of which matter.
X = ch.randn(500, 10)
y = X[:, 0] * 3.0 - X[:, 1] * 2.0 + 0.1 * ch.randn(500)

model = lasso.Lasso(l1=0.1)
model.fit(X, y)
print(model.coef_)  # near zero except the first two
`,
  Pipeline: `import torch as ch

from delphi.transformations import standardization, transformation

ch.manual_seed(0)

x = ch.randn(5000, 2) * 4.0 + 1.0

# Standardize, then standardize again: the second step fits the first's output.
pipeline = transformation.Pipeline(
    [standardization.Standardization(), standardization.Standardization()]
).fit(x)
z = pipeline.transform(x)
print(ch.allclose(pipeline.inverse_transform(z), x.double(), atol=1e-6))
`,
  PolynomialThreshold: `import torch as ch

from delphi import oracle
from delphi.torchnomials import hermite

ch.manual_seed(0)

# Labels: 1 inside the disk of radius 1, 0 outside.
X = ch.randn(5000, 2)
y = (X.norm(dim=1) < 1.0).double()

learned = oracle.PolynomialThreshold(hermite.Hermite(4, 2, prob=True, norm=True))
learned.fit(X, y)

test = ch.randn(5000, 2)
print((learned(test) == (test.norm(dim=1) < 1.0)).float().mean())  # accuracy
`,
  RecoveredSet: `import torch as ch
import torch.distributions as D

from delphi import oracle

ch.manual_seed(0)

# Samples of N(0, I) observed only in the half plane x_1 > 0.
population = ch.randn(50000, 2)
samples = population[population[:, 0] > 0]

recovered = oracle.RecoveredSet(degree=8).fit(samples)
# Membership is decided against the untruncated distribution, once fit.
phi = recovered.given(D.MultivariateNormal(ch.zeros(2), ch.eye(2)))

test = ch.randn(5000, 2)
print((phi(test) == (test[:, 0] > 0)).float().mean())  # agreement with the truth
`,
  Standardization: `import torch as ch

from delphi.transformations import standardization

ch.manual_seed(0)

x = ch.randn(5000, 2) @ ch.tensor([[2.0, 0.0], [1.0, 0.5]]) + 3.0

standard = standardization.Standardization().fit(x)
z = standard.transform(x)
print(z.mean(0), z.T.cov())  # about 0 and the identity
print(ch.allclose(standard.inverse_transform(z), x.double(), atol=1e-6))
`,
  Transformed: `import torch as ch
import torch.distributions.transforms as T

from delphi.torchnomials import hermite, transformed

ch.manual_seed(0)

# Hermite polynomials in log x, for heavy-tailed positive data.
log = T.ExpTransform().inv
basis = transformed.Transformed(hermite.Hermite(4, 1, prob=True, norm=True), log)

samples = ch.distributions.LogNormal(0.0, 1.0).sample([1000, 1])
print(basis.basis(samples).shape)  # (1000, 5): one column per term
`,
  TruncatedLogisticRegression: `import torch as ch

from delphi.stats.truncated import truncated_logistic_regression

ch.manual_seed(0)

# Latent z = w^T x + b + logistic noise; the label is 1{z >= 0}.
w, b = ch.tensor([[1.0], [-2.0]]), 0.5
X = ch.randn(20000, 2)
noise = ch.logit(ch.rand(20000, 1))  # standard logistic draws
z = X @ w + b + noise


def phi(latent):
    """A pair is observed only when its latent is above -1."""
    return latent > -1.0


kept = phi(z).flatten()
X, y = X[kept][:5000], (z[kept][:5000] >= 0).float()

model = truncated_logistic_regression.TruncatedLogisticRegression(phi)
model.fit(X, y)
print(model.avg_coef_, model.avg_intercept_)
`,
  TruncatedLassoRegression: `import torch as ch

from delphi.stats.truncated import truncated_lasso_regression

ch.manual_seed(0)

w = ch.zeros(1000, 1)
w[:5] = 1.0
X = ch.randn(2000, 1000)
y = X @ w + ch.randn(2000, 1)


def phi(z):
    return z.abs() < 4.0


kept = phi(y).flatten()
model = truncated_lasso_regression.TruncatedLassoRegression(
    phi, kept.float().mean().item(), noise_var=1.0, fit_intercept=False
)
model.fit(X[kept][:400], y[kept][:400])
print(model.coef_.abs().topk(5).indices)
`,
  TruncatedLinearRegression: `import torch as ch

from delphi.stats.truncated import truncated_linear_regression

ch.manual_seed(0)

X = ch.randn(20000, 10)
y = X @ ch.ones(10, 1) + 0.5 + ch.randn(20000, 1)


def phi(z):
    return z > 4.0


kept = phi(y).flatten()
model = truncated_linear_regression.TruncatedLinearRegression(
    phi, kept.float().mean().item(), noise_var=1.0
)
model.fit(X[kept], y[kept])
print(model.coef_, model.intercept_)
intervals = model.confidence_intervals(level=0.95)
print(intervals.coef.lower, intervals.coef.upper)
print(model.summary())
`,
  TruncatedMultinomialLogisticRegression: `import torch as ch
import torch.nn.functional

from delphi.stats.truncated import truncated_multinomial_logistic_regression

ch.manual_seed(0)

X = ch.randn(20000, 10)
coef = ch.randn(2, 10) / 3.0
logits = torch.nn.functional.pad(X @ coef.T + 0.5, (1, 0))
z = logits + ch.distributions.Gumbel(0.0, 1.0).sample(logits.shape)


def phi(z):
    """Keep the hard samples: those whose top two latents are close."""
    top = z.topk(2, dim=-1).values
    return top[..., 0] - top[..., 1] < 0.8


kept = phi(z)
y = z.argmax(1, keepdim=True)
model = truncated_multinomial_logistic_regression.TruncatedMultinomialLogisticRegression(phi)
model.fit(X[kept], y[kept])
print(model.coef_, model.intercept_)
print(model.predict_proba(X[:5]))
`,
  TruncatedProbitRegression: `import torch as ch

from delphi.stats.truncated import truncated_probit_regression

ch.manual_seed(0)

X = ch.randn(20000, 10)
z = X @ ch.ones(10, 1) / 3.0 + 0.5 + ch.randn(20000, 1)


def phi(z):
    return z > -1.0


kept = phi(z).flatten()
y = (z >= 0).float()
model = truncated_probit_regression.TruncatedProbitRegression(phi)
model.fit(X[kept], y[kept])
print(model.coef_, model.intercept_)
print(model.predict_proba(X[:5]))
`,
};
