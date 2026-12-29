---
title: "The keyboard isn't in any of your mockups"
description: "Start typing on a phone and a big part of the screen disappears. What I do in my app Teller so that fields and buttons stay within reach anyway."
date: 2026-12-29
tags: ["Design Engineering"]
draft: true
social: "In Figma you always have the whole screen. On a phone the keyboard slides up and covers the bottom part, exactly where the save button lives. Three things that help."
---

I'm drawing a phone screen. A title at the top, two fields in the middle, the button at the bottom. Looks good.

Then someone taps the first field, the keyboard slides up, and the button is gone. It's behind the keyboard. My mockup showed none of that, because there was no keyboard in it.

In [Teller](/projects/teller), my food app, you're always entering something: a food, a package, an amount. It happens in sheets that come up from the bottom. In other words, exactly where the keyboard lives. I sorted out three things for that.

## It only comes when called

When a sheet opens, the app could put the cursor straight into the first field. On a computer that's nice. On a phone it means the sheet opens and half of it is covered in the same moment. You haven't even read what it's about yet.

So in Teller the title gets the focus, never a field. Look first, type second. Tap a field and you get the keyboard. Not before.

## The sheet sits on top

The second thing is down to the phones themselves. On an iPhone the page stays exactly as big as before when the keyboard appears. Whatever is fixed to the bottom stays at the bottom. Which is behind the keyboard. Chrome on Android has [done the same since version 108](https://developer.chrome.com/blog/viewport-resize-behavior).

But you can ask the browser how much is really visible right now. That's called `visualViewport`. Teller asks, then pushes the sheet up until it sits on the keyboard like a book on a shelf.

For Android there's also a shortcut, one setting in the head of the page:

```html
<meta
  name="viewport"
  content="width=device-width, initial-scale=1, interactive-widget=resizes-content"
/>
```

With that, the page shrinks as soon as the keyboard shows up and everything moves together by itself. It isn't enough for the iPhone, so Teller does both.

## The key at the bottom right says what happens

The third one is the smallest and my favourite. You can label the big key at the bottom right. One word on the input is enough:

```html
<input enterkeyhint="next" />
```

Now it says "Next". With `done` it says "Done". Every field in Teller has the right label, and the search field on my [blog](/en/blog) has one too: `search`.

It's a button you don't have to build, it's always in the same place, and your thumb already knows it. A shame if all it shows is an arrow that could mean anything.

<!-- PATRICK: Which field in Teller gave you the most trouble with the keyboard? One concrete example would really carry this post. -->

## Put a grey rectangle on it

My advice isn't code. In your next phone mockup with a form, put a grey rectangle over the bottom half. Can you still see which field you're filling in and what comes next?

If you can't, you're not missing a browser trick. Your layout only ever worked on a phone nobody types on.
