import { may, rights, roles } from "@/content/skynet-case";

/** The main actions in the API and the roles it lets through. */
export function Rights() {
  return (
    <div className="skynet-rights" tabIndex={0} role="region" aria-label="Rights by role">
      <table>
        <thead><tr><th scope="col" className="label">Action</th>{roles.map((role) => <th key={role} scope="col" className="label">{role}</th>)}</tr></thead>
        <tbody data-reveal="rows">
          {rights.map(({ name, by }) => (
            <tr key={name}>
              <th scope="row">{name}</th>
              {roles.map((role) => <td key={role} data-yes={may(role, by) || undefined}><span className="visually-hidden">{may(role, by) ? "Yes" : "No"}</span></td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
