# Today's Implementation Summary

Here is a detailed overview of the features and fixes implemented in the journal system today.

## 1. Author-to-Reviewer Opt-in
**Goal:** Allow authors to express interest in joining the reviewer panel during submission.
*   **Submission Form:** Added a checkbox "Join our Reviewer Panel" to the article submission page.
*   **Role Upgrade:** If selected, the user's role is automatically upgraded to `reviewer` upon successful submission.
*   **Portal Switching:**
    *   **Author Dashboard:** Added a "Switch to Reviewer Portal" button (visible only to reviewers).
    *   **Reviewer Dashboard:** Added a "Switch to Author Portal" button for easy navigation.

## 2. Admin Dashboard & Workflow Refinements
**Goal:** Streamline the editorial process and prevent errors.
*   **"Active" View Default:** The Admin Dashboard now defaults to an **"Active"** filter.
    *   *Submitted, Under Review, Revision Required,* and *Accepted* articles are shown.
    *   *Published* and *Rejected* articles are hidden to reduce clutter (viewable via their specific tabs).
*   **Publishing safety:** The "Publish Issue" button is now **hidden** for articles that are already *Published* or *Rejected*, preventing accidental re-publishing.

## 3. "Send Back to Author" Workflow
**Goal:** Enable admins to request revisions with specific instructions.
*   **Admin Side:**
    *   Added a **"Send back to author"** button for each submission.
    *   Clicking it opens a popup to type **Revision Instructions**.
    *   Updates status to `revision_required` and saves the feedback.
*   **Author Side:**
    *   The submission status updates to "Revision Required".
    *   When viewing the submission, a new **"Revision Instructions"** box appears at the top, displaying the Admin's message.

## 4. Submission Details & File Access
**Goal:** Ensure users can verify their uploaded documents.
*   **New Page:** Created a dedicated **Submission Details Page** for authors (`/author/submission/[id]`).
*   **File Viewing:** Added working "View Manuscript" and "View Cover Letter" buttons.
*   **Fixes:** Resolved "404 Not Found" errors for older files by creating a script to link missing records to a placeholder file.

## 5. Technical Improvements
*   **Status Logic:** Updated filtering constraints to support the new workflows.
*   **UI/UX:** Improved modal visibility and added confirmation steps for critical actions.
