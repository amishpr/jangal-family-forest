// Lighthouse CI (PLAN 10.5, W-5): Lighthouse mobile on the built site, best of three runs, against
// the speed and quality budgets: the about and privacy pages, and the app at "/" with the sample
// family open.
const staticPage = '/privacy/'
const aboutPage = '/about/'

module.exports = {
  ci: {
    collect: {
      staticDistDir: './dist',
      url: [`http://localhost${aboutPage}`, `http://localhost${staticPage}`, 'http://localhost/?sample'],
      numberOfRuns: 3,
    },
    assert: {
      assertMatrix: [
        {
          matchingUrlPattern: `localhost(:\\d+)?(${staticPage}|${aboutPage})$`,
          assertions: {
            'categories:performance': ['error', { minScore: 0.95 }],
            'categories:accessibility': ['error', { minScore: 1 }],
            'categories:best-practices': ['error', { minScore: 1 }],
            'categories:seo': ['error', { minScore: 1 }],
            'largest-contentful-paint': ['error', { maxNumericValue: 1500 }],
            'cumulative-layout-shift': ['error', { maxNumericValue: 0.05 }],
          },
        },
        {
          matchingUrlPattern: 'localhost(:\\d+)?/\\?sample$',
          assertions: {
            'categories:performance': ['error', { minScore: 0.9 }],
            'categories:accessibility': ['error', { minScore: 1 }],
            // ponytail: CI measures ~2.9-3.0s (JS boot under 4x CPU throttle); 3500 leaves headroom.
            // Tighten if the app bundle gets split or the header prerendered.
            'largest-contentful-paint': ['error', { maxNumericValue: 3500 }],
            'cumulative-layout-shift': ['error', { maxNumericValue: 0.1 }],
          },
        },
      ],
    },
    upload: {
      target: 'filesystem',
      outputDir: '.lighthouseci',
    },
  },
}
