# Stick Around website

This is the whole website: plain files, with no Squarespace and no monthly fee. When you change a file on GitHub, Cloudflare republishes the site automatically, usually within a minute or two.

## What's in this folder

| File or folder | What it is |
|---|---|
| `index.html` | Home page |
| `whats-included.html`, `add-ons.html`, `pastevents.html`, `faq.html`, `about-me.html`, `booking.html` | The other pages (each address is the file name without `.html`) |
| `404.html` | The "page not found" page |
| `images/` | Every photo, logo, and icon |
| `css/style.css` | Colors, fonts, sizes, spacing |
| `js/` | Small scripts for the menu, carousels, FAQ dropdowns, gallery, and forms |
| `fonts/`, `fonts.css` | The Syne and Trocchi fonts |
| `_redirects` | Sends old addresses (like /home) to the right page |
| `wrangler.jsonc`, `.assetsignore` | Cloudflare settings; leave these alone |

You will normally only touch the `.html` files and the `images/` folder.

## How to edit a file on GitHub

1. Open your repository on github.com and click the file (for example `faq.html`).
2. Click the pencil icon ("Edit this file") near the top right.
3. Make your change.
4. Click the green **Commit changes…** button, then **Commit changes** again.
5. Wait a minute or two, then refresh the website.

If something looks wrong afterwards, open the file, click **History**, and you can see and undo any earlier change.

## Change text

1. Open the page's file (the table above says which one).
2. Press Ctrl+F (Cmd+F on a Mac) and search for a few words of the text you want to change.
3. Edit only the words between the tags. For example, in `<p>Here's a simple way…</p>`, change the words but leave `<p>` and `</p>` alone.
4. Commit the change.

Things to know:

- Text in *italics* is wrapped in `<em>…</em>`, and **bold** text is wrapped in `<strong>…</strong>`.
- The header (menu) and footer are copied into every page. To change something in them, like a social link or the email address, make the same change in all 8 `.html` files.
- Some characters need a special code: write `&amp;` for &, `&lt;` for <, and `&gt;` for >. Apostrophes and quote marks are fine as they are.

## Swap a photo

The easiest way is to keep the same file name:

1. Get your new photo ready. Save it as a JPG about 1800 pixels wide or smaller, so the page loads quickly.
2. Rename it to exactly match the old photo's name (for example `machine-christina.jpg`).
3. In GitHub, open the `images` folder, click **Add file → Upload files**, drag the photo in, and commit. It replaces the old one.

If the new photo has a different shape (for example portrait instead of landscape), also update the size numbers in the page file. Search the page for the image name and you'll see something like:

```html
<img src="/images/machine-christina.jpg" alt="Christina standing next to the Stick Around sticker machine" width="1365" height="2048">
```

Change `width` and `height` to the new photo's pixel size; this matters most on the Past Events gallery. Change `alt` to a short description of the new photo, which is what screen readers announce.

To use a new file name instead, upload the photo and then change the name after `/images/` in the page file.

## Add or change a form field

The forms are in `index.html` (the "Get in touch" form near the bottom) and `booking.html`. Submissions are sent to Formspree, which emails them to you. Formspree accepts whatever fields the form sends, so you don't have to change anything in Formspree when you add a field.

Each field is one line that looks like this:

```html
<label class="field"><span class="label">How did you hear about us?</span><input type="text" name="How did you hear about us?"></label>
```

- The words in `<span class="label">…</span>` are what visitors see.
- `name="…"` is the label you'll see in the submission email.

**To change a field's wording:** edit the words inside `<span class="label">…</span>`, and the `name` too if you want the email to match.

**To add a field:** copy a similar field's whole line, paste it where you want the new field, and change the label and `name`. Options:

- **Make it required:** add ` required` just before the `>` that closes `<input …>`, and add `<span class="req">(required)</span>` after the label words. Copy the "Event Date" line to see an example.
- **Add a small hint under the label:** add `<p class="hint">Your hint here</p>` right after the closing `</span>` of the label. Copy the "What type of event is this?" line to see an example.
- **Big text box:** use `<textarea name="…"></textarea>` instead of `<input …>`.
- **Other input types:** use `type="email"` for an email, `type="date"` for a date picker, or `type="tel"` for a phone number.

**To remove a field:** delete its whole `<label class="field">…</label>` line.

Don't remove these, because the form needs them:

- the hidden `_gotcha` line, which is the spam trap
- the `_subject` line
- the `action="https://formspree.io/f/…"` part of the `<form>` line

After any form change, send yourself a test submission to make sure it arrives.

## Change the thank-you or error message

Both are in the same page file as the form. Search for `form-thanks` (the message shown after sending) or `form-error` (the message shown if sending fails) and edit the words inside.

## Where everything lives

| What | Where | Notes |
|---|---|---|
| Website code | GitHub: smaashthemac/stickaround | Edits here publish automatically |
| Website hosting | Cloudflare → Workers & Pages → stickaround | Serves stickaroundnow.com and www.stickaroundnow.com |
| DNS records | Cloudflare → stickaroundnow.com → DNS | Moved from Squarespace; Squarespace's old DNS page no longer applies |
| Domain registration and renewal | Squarespace → Domains | Keep auto-renew on |
| Email (hello@) | Google Workspace, billed by Google | MX records point to Google |
| Forms | Formspree | Contact form `xbgylnke`, booking form `mnpvnezk` |
| Newsletter and sequences | MailerLite | Its DNS records are kept in Cloudflare |

Email authentication is set up with three DNS records in Cloudflare. Leave them as they are unless you add another service that sends email for you:

- **SPF** (TXT on the main domain): `v=spf1 include:_spf.google.com include:_spf.mlsend.com ~all`. If a new email service asks you to add an SPF record, add its `include:` to this same record, because a domain can have only one SPF record.
- **DKIM** (TXT `google._domainkey` for Google, CNAME `litesrv._domainkey` for MailerLite)
- **DMARC** (TXT `_dmarc`): `v=DMARC1; p=none`
