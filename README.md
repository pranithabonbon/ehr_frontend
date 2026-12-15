# Careledger

Careledger is a frontend-only demonstration of patient-managed access to electronic health records. The project is built with React and Vite and runs entirely in the browser.

## Run locally

```sh
npm install
npm run dev
```

To create a production build, run `npm run build`.

## Demo features

- Patient and care-provider workspaces with role-aware navigation.
- Sample record library with search, category filtering, detail views, and demo-summary downloads.
- Local upload flow with file validation and simulated encryption/storage progress. Selected files are not uploaded or persisted.
- Patient-managed provider permissions with local grant and revoke interactions.
- Optional MetaMask connection using ethers. The application does not connect to a contract.
- Responsive landing page, dashboard, profile, and record-management views.

All medical records, storage identifiers, encryption states, and access statuses are sample/demo values. There is no backend, database, smart contract, IPFS connection, or real medical-data storage.

## Technology

React, Vite, React Router DOM, Lucide React, ethers, and CSS.
