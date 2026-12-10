#import <assert.h>
#import <bare.h>
#import <js.h>

#import <AppKit/AppKit.h>

#import "bridging.h"

enum {
  bare_app_kit_window_event_did_resize = 1 << 0,
  bare_app_kit_window_event_did_move = 1 << 1,
  bare_app_kit_window_event_will_close = 1 << 2,
  bare_app_kit_window_event_did_become_key = 1 << 3,
  bare_app_kit_window_event_did_resign_key = 1 << 4,
  bare_app_kit_window_event_did_become_main = 1 << 5,
  bare_app_kit_window_event_did_resign_main = 1 << 6,
  bare_app_kit_window_event_did_miniaturize = 1 << 7,
  bare_app_kit_window_event_did_deminiaturize = 1 << 8,
  bare_app_kit_window_event_did_enter_full_screen = 1 << 9,
  bare_app_kit_window_event_did_exit_full_screen = 1 << 10,
  bare_app_kit_window_event_will_start_live_resize = 1 << 11,
  bare_app_kit_window_event_did_end_live_resize = 1 << 12,
  bare_app_kit_window_event_did_change_screen = 1 << 13,
  bare_app_kit_window_event_did_change_backing_properties = 1 << 14,
};

@interface BareWindow : NSWindow <NSWindowDelegate, BareEventTarget> {
@public
  js_env_t *env;
  js_ref_t *ctx;
  int32_t mask;
}

@end

@implementation BareWindow

- (void)dealloc {
  int err;

  err = js_delete_reference(env, ctx);
  assert(err == 0);

  [super dealloc];
}

- (int32_t)eventMask {
  return mask;
}

- (void)setEventMask:(int32_t)value {
  mask = value;
}

- (void)windowDidResize:(NSNotification *)notification {
  if ((mask & bare_app_kit_window_event_did_resize) == 0) return;

  bare_app_kit__emit(env, ctx, "_ondidresize");
}

- (void)windowDidMove:(NSNotification *)notification {
  if ((mask & bare_app_kit_window_event_did_move) == 0) return;

  bare_app_kit__emit(env, ctx, "_ondidmove");
}

- (void)windowWillClose:(NSNotification *)notification {
  if ((mask & bare_app_kit_window_event_will_close) == 0) return;

  bare_app_kit__emit(env, ctx, "_onwillclose");
}

- (void)windowDidBecomeKey:(NSNotification *)notification {
  if ((mask & bare_app_kit_window_event_did_become_key) == 0) return;

  bare_app_kit__emit(env, ctx, "_ondidbecomekey");
}

- (void)windowDidResignKey:(NSNotification *)notification {
  if ((mask & bare_app_kit_window_event_did_resign_key) == 0) return;

  bare_app_kit__emit(env, ctx, "_ondidresignkey");
}

- (void)windowDidBecomeMain:(NSNotification *)notification {
  if ((mask & bare_app_kit_window_event_did_become_main) == 0) return;

  bare_app_kit__emit(env, ctx, "_ondidbecomemain");
}

- (void)windowDidResignMain:(NSNotification *)notification {
  if ((mask & bare_app_kit_window_event_did_resign_main) == 0) return;

  bare_app_kit__emit(env, ctx, "_ondidresignmain");
}

- (void)windowDidMiniaturize:(NSNotification *)notification {
  if ((mask & bare_app_kit_window_event_did_miniaturize) == 0) return;

  bare_app_kit__emit(env, ctx, "_ondidminiaturize");
}

- (void)windowDidDeminiaturize:(NSNotification *)notification {
  if ((mask & bare_app_kit_window_event_did_deminiaturize) == 0) return;

  bare_app_kit__emit(env, ctx, "_ondiddeminiaturize");
}

- (void)windowDidEnterFullScreen:(NSNotification *)notification {
  if ((mask & bare_app_kit_window_event_did_enter_full_screen) == 0) return;

  bare_app_kit__emit(env, ctx, "_ondidenterfullscreen");
}

- (void)windowDidExitFullScreen:(NSNotification *)notification {
  if ((mask & bare_app_kit_window_event_did_exit_full_screen) == 0) return;

  bare_app_kit__emit(env, ctx, "_ondidexitfullscreen");
}

- (void)windowWillStartLiveResize:(NSNotification *)notification {
  if ((mask & bare_app_kit_window_event_will_start_live_resize) == 0) return;

  bare_app_kit__emit(env, ctx, "_onwillstartliveresize");
}

- (void)windowDidEndLiveResize:(NSNotification *)notification {
  if ((mask & bare_app_kit_window_event_did_end_live_resize) == 0) return;

  bare_app_kit__emit(env, ctx, "_ondidendliveresize");
}

- (void)windowDidChangeScreen:(NSNotification *)notification {
  if ((mask & bare_app_kit_window_event_did_change_screen) == 0) return;

  bare_app_kit__emit(env, ctx, "_ondidchangescreen");
}

- (void)windowDidChangeBackingProperties:(NSNotification *)notification {
  if ((mask & bare_app_kit_window_event_did_change_backing_properties) == 0) return;

  bare_app_kit__emit(env, ctx, "_ondidchangebackingproperties");
}

@end

static js_value_t *
bare_app_kit_window_init(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 8;
  js_value_t *argv[8];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 8);

  double x;
  if (!bare_app_kit__read_double(env, argv[0], "x", &x)) return NULL;

  double y;
  if (!bare_app_kit__read_double(env, argv[1], "y", &y)) return NULL;

  double width;
  if (!bare_app_kit__read_double(env, argv[2], "width", &width)) return NULL;

  double height;
  if (!bare_app_kit__read_double(env, argv[3], "height", &height)) return NULL;

  int32_t style_mask;
  if (!bare_app_kit__read_int32(env, argv[4], "style_mask", &style_mask)) return NULL;

  int32_t backing;
  if (!bare_app_kit__read_int32(env, argv[5], "backing", &backing)) return NULL;

  bool defer;
  if (!bare_app_kit__read_bool(env, argv[6], "defer", &defer)) return NULL;

  js_value_t *result;

  @autoreleasepool {
    BareWindow *handle = [[[BareWindow alloc]
      initWithContentRect:NSMakeRect(x, y, width, height)
                styleMask:style_mask
                  backing:backing
                    defer:defer] autorelease];

    result = bare_foundation_bridge(env, registry, handle);

    handle->env = env;

    // Weak, so the native object does not keep its own wrapper alive. Events
    // are dropped once the wrapper is collected.
    err = js_create_reference(env, argv[7], 0, &handle->ctx);
    assert(err == 0);

    [handle setDelegate:handle];

    // The window belongs to its wrapper, so it must not free itself.
    [handle setReleasedWhenClosed:NO];
  }

  return result;
}

static js_value_t *
bare_app_kit_window_title(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 2;
  js_value_t *argv[2];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1 || argc == 2);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  js_value_t *result = NULL;

  @autoreleasepool {
    NSWindow *window = (__bridge NSWindow *) handle;

    if (argc == 1) {
      result = bare_app_kit__from_string(env, window.title);
    } else {
      NSString *title;
      if (!bare_app_kit__read_string(env, argv[1], "title", &title)) return NULL;

      window.title = title;
    }
  }

  return result;
}

static js_value_t *
bare_app_kit_window_subtitle(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 2;
  js_value_t *argv[2];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1 || argc == 2);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  js_value_t *result = NULL;

  @autoreleasepool {
    NSWindow *window = (__bridge NSWindow *) handle;

    if (argc == 1) {
      result = bare_app_kit__from_string(env, window.subtitle);
    } else {
      NSString *subtitle;
      if (!bare_app_kit__read_string(env, argv[1], "subtitle", &subtitle)) return NULL;

      window.subtitle = subtitle;
    }
  }

  return result;
}

static js_value_t *
bare_app_kit_window_represented_filename(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 2;
  js_value_t *argv[2];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1 || argc == 2);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  js_value_t *result = NULL;

  @autoreleasepool {
    NSWindow *window = (__bridge NSWindow *) handle;

    if (argc == 1) {
      result = bare_app_kit__from_string(env, window.representedFilename);
    } else {
      NSString *represented_filename;
      if (!bare_app_kit__read_string(env, argv[1], "representedFilename", &represented_filename)) return NULL;

      window.representedFilename = represented_filename;
    }
  }

  return result;
}

static js_value_t *
bare_app_kit_window_miniwindow_title(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 2;
  js_value_t *argv[2];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1 || argc == 2);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  js_value_t *result = NULL;

  @autoreleasepool {
    NSWindow *window = (__bridge NSWindow *) handle;

    if (argc == 1) {
      result = bare_app_kit__from_string(env, window.miniwindowTitle);
    } else {
      NSString *miniwindow_title;
      if (!bare_app_kit__read_nullable_string(env, argv[1], "miniwindowTitle", &miniwindow_title)) return NULL;

      window.miniwindowTitle = miniwindow_title;
    }
  }

  return result;
}

static js_value_t *
bare_app_kit_window_frame_autosave_name(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 1;
  js_value_t *argv[1];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  js_value_t *result;

  @autoreleasepool {
    NSWindow *window = (__bridge NSWindow *) handle;

    result = bare_app_kit__from_string(env, window.frameAutosaveName);
  }

  return result;
}

// Where the tab key starts. A window whose first responder is itself has
// nowhere to start its key view loop, so tabbing does nothing until something
// gets focus another way.
static js_value_t *
bare_app_kit_window_initial_first_responder(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 2;
  js_value_t *argv[2];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1 || argc == 2);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  js_value_t *result = NULL;

  @autoreleasepool {
    NSWindow *window = (__bridge NSWindow *) handle;

    if (argc == 1) {
      result = bare_foundation_bridge(env, registry, window.initialFirstResponder);
    } else {
      id initial_first_responder;
      if (!bare_app_kit__read_nullable_object(env, registry, argv[1], "initialFirstResponder", [NSView class], &initial_first_responder)) return NULL;

      window.initialFirstResponder = initial_first_responder;
    }
  }

  return result;
}

static js_value_t *
bare_app_kit_window_content_view(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 2;
  js_value_t *argv[2];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1 || argc == 2);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  js_value_t *result = NULL;

  @autoreleasepool {
    NSWindow *window = (__bridge NSWindow *) handle;

    if (argc == 1) {
      result = bare_foundation_bridge(env, registry, window.contentView);
    } else {
      id content_view;
      if (!bare_app_kit__read_nullable_object(env, registry, argv[1], "contentView", [NSView class], &content_view)) return NULL;

      window.contentView = content_view;
    }
  }

  return result;
}

static js_value_t *
bare_app_kit_window_background_color(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 2;
  js_value_t *argv[2];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1 || argc == 2);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  js_value_t *result = NULL;

  @autoreleasepool {
    NSWindow *window = (__bridge NSWindow *) handle;

    if (argc == 1) {
      result = bare_foundation_bridge(env, registry, window.backgroundColor);
    } else {
      id background_color;
      if (!bare_app_kit__read_nullable_object(env, registry, argv[1], "backgroundColor", [NSColor class], &background_color)) return NULL;

      window.backgroundColor = background_color;
    }
  }

  return result;
}

static js_value_t *
bare_app_kit_window_miniwindow_image(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 2;
  js_value_t *argv[2];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1 || argc == 2);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  js_value_t *result = NULL;

  @autoreleasepool {
    NSWindow *window = (__bridge NSWindow *) handle;

    if (argc == 1) {
      result = bare_foundation_bridge(env, registry, window.miniwindowImage);
    } else {
      id miniwindow_image;
      if (!bare_app_kit__read_nullable_object(env, registry, argv[1], "miniwindowImage", [NSImage class], &miniwindow_image)) return NULL;

      window.miniwindowImage = miniwindow_image;
    }
  }

  return result;
}

static js_value_t *
bare_app_kit_window_toolbar(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 2;
  js_value_t *argv[2];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1 || argc == 2);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  js_value_t *result = NULL;

  @autoreleasepool {
    NSWindow *window = (__bridge NSWindow *) handle;

    if (argc == 1) {
      result = bare_foundation_bridge(env, registry, window.toolbar);
    } else {
      id toolbar;
      if (!bare_app_kit__read_nullable_object(env, registry, argv[1], "toolbar", [NSToolbar class], &toolbar)) return NULL;

      window.toolbar = toolbar;
    }
  }

  return result;
}

static js_value_t *
bare_app_kit_window_appearance(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 2;
  js_value_t *argv[2];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1 || argc == 2);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  js_value_t *result = NULL;

  @autoreleasepool {
    NSWindow *window = (__bridge NSWindow *) handle;

    if (argc == 1) {
      result = bare_foundation_bridge(env, registry, window.appearance);
    } else {
      id appearance;
      if (!bare_app_kit__read_nullable_object(env, registry, argv[1], "appearance", [NSAppearance class], &appearance)) return NULL;

      window.appearance = appearance;
    }
  }

  return result;
}

static js_value_t *
bare_app_kit_window_effective_appearance(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 1;
  js_value_t *argv[1];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  js_value_t *result;

  @autoreleasepool {
    NSWindow *window = (__bridge NSWindow *) handle;

    result = bare_foundation_bridge(env, registry, window.effectiveAppearance);
  }

  return result;
}

static js_value_t *
bare_app_kit_window_parent_window(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 2;
  js_value_t *argv[2];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1 || argc == 2);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  js_value_t *result = NULL;

  @autoreleasepool {
    NSWindow *window = (__bridge NSWindow *) handle;

    if (argc == 1) {
      result = bare_foundation_bridge(env, registry, window.parentWindow);
    } else {
      id parent_window;
      if (!bare_app_kit__read_nullable_object(env, registry, argv[1], "parentWindow", [NSWindow class], &parent_window)) return NULL;

      window.parentWindow = parent_window;
    }
  }

  return result;
}

static js_value_t *
bare_app_kit_window_attached_sheet(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 1;
  js_value_t *argv[1];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  js_value_t *result;

  @autoreleasepool {
    NSWindow *window = (__bridge NSWindow *) handle;

    result = bare_foundation_bridge(env, registry, window.attachedSheet);
  }

  return result;
}

static js_value_t *
bare_app_kit_window_style_mask(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 2;
  js_value_t *argv[2];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1 || argc == 2);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  js_value_t *result = NULL;

  @autoreleasepool {
    NSWindow *window = (__bridge NSWindow *) handle;

    if (argc == 1) {
      err = js_create_int32(env, window.styleMask, &result);
      assert(err == 0);
    } else {
      int32_t style_mask;
      if (!bare_app_kit__read_int32(env, argv[1], "style_mask", &style_mask)) return NULL;

      window.styleMask = style_mask;
    }
  }

  return result;
}

static js_value_t *
bare_app_kit_window_level(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 2;
  js_value_t *argv[2];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1 || argc == 2);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  js_value_t *result = NULL;

  @autoreleasepool {
    NSWindow *window = (__bridge NSWindow *) handle;

    if (argc == 1) {
      err = js_create_int32(env, window.level, &result);
      assert(err == 0);
    } else {
      int32_t level;
      if (!bare_app_kit__read_int32(env, argv[1], "level", &level)) return NULL;

      window.level = level;
    }
  }

  return result;
}

static js_value_t *
bare_app_kit_window_collection_behavior(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 2;
  js_value_t *argv[2];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1 || argc == 2);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  js_value_t *result = NULL;

  @autoreleasepool {
    NSWindow *window = (__bridge NSWindow *) handle;

    if (argc == 1) {
      err = js_create_int32(env, window.collectionBehavior, &result);
      assert(err == 0);
    } else {
      int32_t collection_behavior;
      if (!bare_app_kit__read_int32(env, argv[1], "collection_behavior", &collection_behavior)) return NULL;

      window.collectionBehavior = collection_behavior;
    }
  }

  return result;
}

static js_value_t *
bare_app_kit_window_animation_behavior(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 2;
  js_value_t *argv[2];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1 || argc == 2);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  js_value_t *result = NULL;

  @autoreleasepool {
    NSWindow *window = (__bridge NSWindow *) handle;

    if (argc == 1) {
      err = js_create_int32(env, window.animationBehavior, &result);
      assert(err == 0);
    } else {
      int32_t animation_behavior;
      if (!bare_app_kit__read_int32(env, argv[1], "animation_behavior", &animation_behavior)) return NULL;

      window.animationBehavior = animation_behavior;
    }
  }

  return result;
}

static js_value_t *
bare_app_kit_window_title_visibility(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 2;
  js_value_t *argv[2];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1 || argc == 2);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  js_value_t *result = NULL;

  @autoreleasepool {
    NSWindow *window = (__bridge NSWindow *) handle;

    if (argc == 1) {
      err = js_create_int32(env, window.titleVisibility, &result);
      assert(err == 0);
    } else {
      int32_t title_visibility;
      if (!bare_app_kit__read_int32(env, argv[1], "title_visibility", &title_visibility)) return NULL;

      window.titleVisibility = title_visibility;
    }
  }

  return result;
}

static js_value_t *
bare_app_kit_window_toolbar_style(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 2;
  js_value_t *argv[2];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1 || argc == 2);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  js_value_t *result = NULL;

  @autoreleasepool {
    NSWindow *window = (__bridge NSWindow *) handle;

    if (argc == 1) {
      err = js_create_int32(env, window.toolbarStyle, &result);
      assert(err == 0);
    } else {
      int32_t toolbar_style;
      if (!bare_app_kit__read_int32(env, argv[1], "toolbar_style", &toolbar_style)) return NULL;

      window.toolbarStyle = toolbar_style;
    }
  }

  return result;
}

static js_value_t *
bare_app_kit_window_titlebar_separator_style(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 2;
  js_value_t *argv[2];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1 || argc == 2);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  js_value_t *result = NULL;

  @autoreleasepool {
    NSWindow *window = (__bridge NSWindow *) handle;

    if (argc == 1) {
      err = js_create_int32(env, window.titlebarSeparatorStyle, &result);
      assert(err == 0);
    } else {
      int32_t titlebar_separator_style;
      if (!bare_app_kit__read_int32(env, argv[1], "titlebar_separator_style", &titlebar_separator_style)) return NULL;

      window.titlebarSeparatorStyle = titlebar_separator_style;
    }
  }

  return result;
}

static js_value_t *
bare_app_kit_window_tabbing_mode(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 2;
  js_value_t *argv[2];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1 || argc == 2);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  js_value_t *result = NULL;

  @autoreleasepool {
    NSWindow *window = (__bridge NSWindow *) handle;

    if (argc == 1) {
      err = js_create_int32(env, window.tabbingMode, &result);
      assert(err == 0);
    } else {
      int32_t tabbing_mode;
      if (!bare_app_kit__read_int32(env, argv[1], "tabbing_mode", &tabbing_mode)) return NULL;

      window.tabbingMode = tabbing_mode;
    }
  }

  return result;
}

static js_value_t *
bare_app_kit_window_window_number(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 1;
  js_value_t *argv[1];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  js_value_t *result;

  @autoreleasepool {
    NSWindow *window = (__bridge NSWindow *) handle;

    err = js_create_int32(env, window.windowNumber, &result);
    assert(err == 0);
  }

  return result;
}

static js_value_t *
bare_app_kit_window_titlebar_appears_transparent(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 2;
  js_value_t *argv[2];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1 || argc == 2);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  js_value_t *result = NULL;

  @autoreleasepool {
    NSWindow *window = (__bridge NSWindow *) handle;

    if (argc == 1) {
      err = js_get_boolean(env, window.titlebarAppearsTransparent, &result);
      assert(err == 0);
    } else {
      bool titlebar_appears_transparent;
      if (!bare_app_kit__read_bool(env, argv[1], "titlebar_appears_transparent", &titlebar_appears_transparent)) return NULL;

      window.titlebarAppearsTransparent = titlebar_appears_transparent;
    }
  }

  return result;
}

static js_value_t *
bare_app_kit_window_excluded_from_windows_menu(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 2;
  js_value_t *argv[2];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1 || argc == 2);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  js_value_t *result = NULL;

  @autoreleasepool {
    NSWindow *window = (__bridge NSWindow *) handle;

    if (argc == 1) {
      err = js_get_boolean(env, window.excludedFromWindowsMenu, &result);
      assert(err == 0);
    } else {
      bool excluded_from_windows_menu;
      if (!bare_app_kit__read_bool(env, argv[1], "excluded_from_windows_menu", &excluded_from_windows_menu)) return NULL;

      window.excludedFromWindowsMenu = excluded_from_windows_menu;
    }
  }

  return result;
}

static js_value_t *
bare_app_kit_window_document_edited(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 2;
  js_value_t *argv[2];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1 || argc == 2);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  js_value_t *result = NULL;

  @autoreleasepool {
    NSWindow *window = (__bridge NSWindow *) handle;

    if (argc == 1) {
      err = js_get_boolean(env, window.documentEdited, &result);
      assert(err == 0);
    } else {
      bool document_edited;
      if (!bare_app_kit__read_bool(env, argv[1], "document_edited", &document_edited)) return NULL;

      window.documentEdited = document_edited;
    }
  }

  return result;
}

static js_value_t *
bare_app_kit_window_movable(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 2;
  js_value_t *argv[2];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1 || argc == 2);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  js_value_t *result = NULL;

  @autoreleasepool {
    NSWindow *window = (__bridge NSWindow *) handle;

    if (argc == 1) {
      err = js_get_boolean(env, window.movable, &result);
      assert(err == 0);
    } else {
      bool movable;
      if (!bare_app_kit__read_bool(env, argv[1], "movable", &movable)) return NULL;

      window.movable = movable;
    }
  }

  return result;
}

static js_value_t *
bare_app_kit_window_movable_by_window_background(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 2;
  js_value_t *argv[2];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1 || argc == 2);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  js_value_t *result = NULL;

  @autoreleasepool {
    NSWindow *window = (__bridge NSWindow *) handle;

    if (argc == 1) {
      err = js_get_boolean(env, window.movableByWindowBackground, &result);
      assert(err == 0);
    } else {
      bool movable_by_window_background;
      if (!bare_app_kit__read_bool(env, argv[1], "movable_by_window_background", &movable_by_window_background)) return NULL;

      window.movableByWindowBackground = movable_by_window_background;
    }
  }

  return result;
}

static js_value_t *
bare_app_kit_window_hides_on_deactivate(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 2;
  js_value_t *argv[2];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1 || argc == 2);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  js_value_t *result = NULL;

  @autoreleasepool {
    NSWindow *window = (__bridge NSWindow *) handle;

    if (argc == 1) {
      err = js_get_boolean(env, window.hidesOnDeactivate, &result);
      assert(err == 0);
    } else {
      bool hides_on_deactivate;
      if (!bare_app_kit__read_bool(env, argv[1], "hides_on_deactivate", &hides_on_deactivate)) return NULL;

      window.hidesOnDeactivate = hides_on_deactivate;
    }
  }

  return result;
}

static js_value_t *
bare_app_kit_window_can_hide(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 2;
  js_value_t *argv[2];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1 || argc == 2);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  js_value_t *result = NULL;

  @autoreleasepool {
    NSWindow *window = (__bridge NSWindow *) handle;

    if (argc == 1) {
      err = js_get_boolean(env, window.canHide, &result);
      assert(err == 0);
    } else {
      bool can_hide;
      if (!bare_app_kit__read_bool(env, argv[1], "can_hide", &can_hide)) return NULL;

      window.canHide = can_hide;
    }
  }

  return result;
}

static js_value_t *
bare_app_kit_window_has_shadow(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 2;
  js_value_t *argv[2];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1 || argc == 2);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  js_value_t *result = NULL;

  @autoreleasepool {
    NSWindow *window = (__bridge NSWindow *) handle;

    if (argc == 1) {
      err = js_get_boolean(env, window.hasShadow, &result);
      assert(err == 0);
    } else {
      bool has_shadow;
      if (!bare_app_kit__read_bool(env, argv[1], "has_shadow", &has_shadow)) return NULL;

      window.hasShadow = has_shadow;
    }
  }

  return result;
}

static js_value_t *
bare_app_kit_window_opaque(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 2;
  js_value_t *argv[2];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1 || argc == 2);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  js_value_t *result = NULL;

  @autoreleasepool {
    NSWindow *window = (__bridge NSWindow *) handle;

    if (argc == 1) {
      err = js_get_boolean(env, window.opaque, &result);
      assert(err == 0);
    } else {
      bool opaque;
      if (!bare_app_kit__read_bool(env, argv[1], "opaque", &opaque)) return NULL;

      window.opaque = opaque;
    }
  }

  return result;
}

static js_value_t *
bare_app_kit_window_preserves_content_during_live_resize(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 2;
  js_value_t *argv[2];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1 || argc == 2);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  js_value_t *result = NULL;

  @autoreleasepool {
    NSWindow *window = (__bridge NSWindow *) handle;

    if (argc == 1) {
      err = js_get_boolean(env, window.preservesContentDuringLiveResize, &result);
      assert(err == 0);
    } else {
      bool preserves_content_during_live_resize;
      if (!bare_app_kit__read_bool(env, argv[1], "preserves_content_during_live_resize", &preserves_content_during_live_resize)) return NULL;

      window.preservesContentDuringLiveResize = preserves_content_during_live_resize;
    }
  }

  return result;
}

static js_value_t *
bare_app_kit_window_allows_concurrent_view_drawing(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 2;
  js_value_t *argv[2];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1 || argc == 2);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  js_value_t *result = NULL;

  @autoreleasepool {
    NSWindow *window = (__bridge NSWindow *) handle;

    if (argc == 1) {
      err = js_get_boolean(env, window.allowsConcurrentViewDrawing, &result);
      assert(err == 0);
    } else {
      bool allows_concurrent_view_drawing;
      if (!bare_app_kit__read_bool(env, argv[1], "allows_concurrent_view_drawing", &allows_concurrent_view_drawing)) return NULL;

      window.allowsConcurrentViewDrawing = allows_concurrent_view_drawing;
    }
  }

  return result;
}

static js_value_t *
bare_app_kit_window_views_need_display(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 2;
  js_value_t *argv[2];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1 || argc == 2);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  js_value_t *result = NULL;

  @autoreleasepool {
    NSWindow *window = (__bridge NSWindow *) handle;

    if (argc == 1) {
      err = js_get_boolean(env, window.viewsNeedDisplay, &result);
      assert(err == 0);
    } else {
      bool views_need_display;
      if (!bare_app_kit__read_bool(env, argv[1], "views_need_display", &views_need_display)) return NULL;

      window.viewsNeedDisplay = views_need_display;
    }
  }

  return result;
}

static js_value_t *
bare_app_kit_window_autorecalculates_key_view_loop(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 2;
  js_value_t *argv[2];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1 || argc == 2);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  js_value_t *result = NULL;

  @autoreleasepool {
    NSWindow *window = (__bridge NSWindow *) handle;

    if (argc == 1) {
      err = js_get_boolean(env, window.autorecalculatesKeyViewLoop, &result);
      assert(err == 0);
    } else {
      bool autorecalculates_key_view_loop;
      if (!bare_app_kit__read_bool(env, argv[1], "autorecalculates_key_view_loop", &autorecalculates_key_view_loop)) return NULL;

      window.autorecalculatesKeyViewLoop = autorecalculates_key_view_loop;
    }
  }

  return result;
}

static js_value_t *
bare_app_kit_window_works_when_modal(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 1;
  js_value_t *argv[1];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  js_value_t *result;

  @autoreleasepool {
    NSWindow *window = (__bridge NSWindow *) handle;

    err = js_get_boolean(env, window.worksWhenModal, &result);
    assert(err == 0);
  }

  return result;
}

static js_value_t *
bare_app_kit_window_visible(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 1;
  js_value_t *argv[1];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  js_value_t *result;

  @autoreleasepool {
    NSWindow *window = (__bridge NSWindow *) handle;

    err = js_get_boolean(env, window.visible, &result);
    assert(err == 0);
  }

  return result;
}

static js_value_t *
bare_app_kit_window_key_window(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 1;
  js_value_t *argv[1];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  js_value_t *result;

  @autoreleasepool {
    NSWindow *window = (__bridge NSWindow *) handle;

    err = js_get_boolean(env, window.keyWindow, &result);
    assert(err == 0);
  }

  return result;
}

static js_value_t *
bare_app_kit_window_main_window(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 1;
  js_value_t *argv[1];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  js_value_t *result;

  @autoreleasepool {
    NSWindow *window = (__bridge NSWindow *) handle;

    err = js_get_boolean(env, window.mainWindow, &result);
    assert(err == 0);
  }

  return result;
}

static js_value_t *
bare_app_kit_window_zoomed(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 1;
  js_value_t *argv[1];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  js_value_t *result;

  @autoreleasepool {
    NSWindow *window = (__bridge NSWindow *) handle;

    err = js_get_boolean(env, window.zoomed, &result);
    assert(err == 0);
  }

  return result;
}

static js_value_t *
bare_app_kit_window_miniaturized(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 1;
  js_value_t *argv[1];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  js_value_t *result;

  @autoreleasepool {
    NSWindow *window = (__bridge NSWindow *) handle;

    err = js_get_boolean(env, window.miniaturized, &result);
    assert(err == 0);
  }

  return result;
}

static js_value_t *
bare_app_kit_window_in_live_resize(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 1;
  js_value_t *argv[1];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  js_value_t *result;

  @autoreleasepool {
    NSWindow *window = (__bridge NSWindow *) handle;

    err = js_get_boolean(env, window.inLiveResize, &result);
    assert(err == 0);
  }

  return result;
}

static js_value_t *
bare_app_kit_window_on_active_space(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 1;
  js_value_t *argv[1];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  js_value_t *result;

  @autoreleasepool {
    NSWindow *window = (__bridge NSWindow *) handle;

    err = js_get_boolean(env, window.onActiveSpace, &result);
    assert(err == 0);
  }

  return result;
}

static js_value_t *
bare_app_kit_window_sheet(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 1;
  js_value_t *argv[1];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  js_value_t *result;

  @autoreleasepool {
    NSWindow *window = (__bridge NSWindow *) handle;

    err = js_get_boolean(env, window.sheet, &result);
    assert(err == 0);
  }

  return result;
}

static js_value_t *
bare_app_kit_window_can_become_key_window(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 1;
  js_value_t *argv[1];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  js_value_t *result;

  @autoreleasepool {
    NSWindow *window = (__bridge NSWindow *) handle;

    err = js_get_boolean(env, window.canBecomeKeyWindow, &result);
    assert(err == 0);
  }

  return result;
}

static js_value_t *
bare_app_kit_window_can_become_main_window(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 1;
  js_value_t *argv[1];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  js_value_t *result;

  @autoreleasepool {
    NSWindow *window = (__bridge NSWindow *) handle;

    err = js_get_boolean(env, window.canBecomeMainWindow, &result);
    assert(err == 0);
  }

  return result;
}

static js_value_t *
bare_app_kit_window_alpha_value(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 2;
  js_value_t *argv[2];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1 || argc == 2);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  js_value_t *result = NULL;

  @autoreleasepool {
    NSWindow *window = (__bridge NSWindow *) handle;

    if (argc == 1) {
      err = js_create_double(env, window.alphaValue, &result);
      assert(err == 0);
    } else {
      double alpha_value;
      if (!bare_app_kit__read_double(env, argv[1], "alpha_value", &alpha_value)) return NULL;

      window.alphaValue = alpha_value;
    }
  }

  return result;
}

static js_value_t *
bare_app_kit_window_backing_scale_factor(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 1;
  js_value_t *argv[1];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  js_value_t *result;

  @autoreleasepool {
    NSWindow *window = (__bridge NSWindow *) handle;

    err = js_create_double(env, window.backingScaleFactor, &result);
    assert(err == 0);
  }

  return result;
}

static js_value_t *
bare_app_kit_window_screen(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 1;
  js_value_t *argv[1];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  js_value_t *result;

  @autoreleasepool {
    NSWindow *window = (__bridge NSWindow *) handle;

    result = bare_foundation_bridge(env, registry, window.screen);
  }

  return result;
}

static js_value_t *
bare_app_kit_window_frame(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 1;
  js_value_t *argv[1];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  js_value_t *result;

  @autoreleasepool {
    NSWindow *window = (__bridge NSWindow *) handle;

    result = bare_app_kit__from_rect(env, window.frame);
  }

  return result;
}

static js_value_t *
bare_app_kit_window_content_layout_rect(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 1;
  js_value_t *argv[1];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  js_value_t *result;

  @autoreleasepool {
    NSWindow *window = (__bridge NSWindow *) handle;

    result = bare_app_kit__from_rect(env, window.contentLayoutRect);
  }

  return result;
}

static js_value_t *
bare_app_kit_window_min_size(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 3;
  js_value_t *argv[3];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1 || argc == 3);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  js_value_t *result = NULL;

  @autoreleasepool {
    NSWindow *window = (__bridge NSWindow *) handle;

    if (argc == 1) {
      result = bare_app_kit__from_size(env, window.minSize);
    } else {
      double width;
      if (!bare_app_kit__read_double(env, argv[1], "width", &width)) return NULL;

      double height;
      if (!bare_app_kit__read_double(env, argv[2], "height", &height)) return NULL;

      window.minSize = NSMakeSize(width, height);
    }
  }

  return result;
}

static js_value_t *
bare_app_kit_window_max_size(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 3;
  js_value_t *argv[3];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1 || argc == 3);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  js_value_t *result = NULL;

  @autoreleasepool {
    NSWindow *window = (__bridge NSWindow *) handle;

    if (argc == 1) {
      result = bare_app_kit__from_size(env, window.maxSize);
    } else {
      double width;
      if (!bare_app_kit__read_double(env, argv[1], "width", &width)) return NULL;

      double height;
      if (!bare_app_kit__read_double(env, argv[2], "height", &height)) return NULL;

      window.maxSize = NSMakeSize(width, height);
    }
  }

  return result;
}

static js_value_t *
bare_app_kit_window_content_min_size(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 3;
  js_value_t *argv[3];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1 || argc == 3);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  js_value_t *result = NULL;

  @autoreleasepool {
    NSWindow *window = (__bridge NSWindow *) handle;

    if (argc == 1) {
      result = bare_app_kit__from_size(env, window.contentMinSize);
    } else {
      double width;
      if (!bare_app_kit__read_double(env, argv[1], "width", &width)) return NULL;

      double height;
      if (!bare_app_kit__read_double(env, argv[2], "height", &height)) return NULL;

      window.contentMinSize = NSMakeSize(width, height);
    }
  }

  return result;
}

static js_value_t *
bare_app_kit_window_content_max_size(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 3;
  js_value_t *argv[3];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1 || argc == 3);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  js_value_t *result = NULL;

  @autoreleasepool {
    NSWindow *window = (__bridge NSWindow *) handle;

    if (argc == 1) {
      result = bare_app_kit__from_size(env, window.contentMaxSize);
    } else {
      double width;
      if (!bare_app_kit__read_double(env, argv[1], "width", &width)) return NULL;

      double height;
      if (!bare_app_kit__read_double(env, argv[2], "height", &height)) return NULL;

      window.contentMaxSize = NSMakeSize(width, height);
    }
  }

  return result;
}

static js_value_t *
bare_app_kit_window_resize_increments(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 3;
  js_value_t *argv[3];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1 || argc == 3);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  js_value_t *result = NULL;

  @autoreleasepool {
    NSWindow *window = (__bridge NSWindow *) handle;

    if (argc == 1) {
      result = bare_app_kit__from_size(env, window.resizeIncrements);
    } else {
      double width;
      if (!bare_app_kit__read_double(env, argv[1], "width", &width)) return NULL;

      double height;
      if (!bare_app_kit__read_double(env, argv[2], "height", &height)) return NULL;

      window.resizeIncrements = NSMakeSize(width, height);
    }
  }

  return result;
}

static js_value_t *
bare_app_kit_window_aspect_ratio(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 3;
  js_value_t *argv[3];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1 || argc == 3);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  js_value_t *result = NULL;

  @autoreleasepool {
    NSWindow *window = (__bridge NSWindow *) handle;

    if (argc == 1) {
      result = bare_app_kit__from_size(env, window.aspectRatio);
    } else {
      double width;
      if (!bare_app_kit__read_double(env, argv[1], "width", &width)) return NULL;

      double height;
      if (!bare_app_kit__read_double(env, argv[2], "height", &height)) return NULL;

      window.aspectRatio = NSMakeSize(width, height);
    }
  }

  return result;
}

static js_value_t *
bare_app_kit_window_content_resize_increments(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 3;
  js_value_t *argv[3];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1 || argc == 3);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  js_value_t *result = NULL;

  @autoreleasepool {
    NSWindow *window = (__bridge NSWindow *) handle;

    if (argc == 1) {
      result = bare_app_kit__from_size(env, window.contentResizeIncrements);
    } else {
      double width;
      if (!bare_app_kit__read_double(env, argv[1], "width", &width)) return NULL;

      double height;
      if (!bare_app_kit__read_double(env, argv[2], "height", &height)) return NULL;

      window.contentResizeIncrements = NSMakeSize(width, height);
    }
  }

  return result;
}

static js_value_t *
bare_app_kit_window_content_aspect_ratio(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 3;
  js_value_t *argv[3];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1 || argc == 3);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  js_value_t *result = NULL;

  @autoreleasepool {
    NSWindow *window = (__bridge NSWindow *) handle;

    if (argc == 1) {
      result = bare_app_kit__from_size(env, window.contentAspectRatio);
    } else {
      double width;
      if (!bare_app_kit__read_double(env, argv[1], "width", &width)) return NULL;

      double height;
      if (!bare_app_kit__read_double(env, argv[2], "height", &height)) return NULL;

      window.contentAspectRatio = NSMakeSize(width, height);
    }
  }

  return result;
}

static js_value_t *
bare_app_kit_window_center(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 1;
  js_value_t *argv[1];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  @autoreleasepool {
    NSWindow *window = (__bridge NSWindow *) handle;

    [window center];
  }

  return NULL;
}

static js_value_t *
bare_app_kit_window_close(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 1;
  js_value_t *argv[1];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  @autoreleasepool {
    NSWindow *window = (__bridge NSWindow *) handle;

    [window close];
  }

  return NULL;
}

static js_value_t *
bare_app_kit_window_perform_close(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 1;
  js_value_t *argv[1];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  @autoreleasepool {
    NSWindow *window = (__bridge NSWindow *) handle;

    [window performClose:nil];
  }

  return NULL;
}

static js_value_t *
bare_app_kit_window_make_key_window(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 1;
  js_value_t *argv[1];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  @autoreleasepool {
    NSWindow *window = (__bridge NSWindow *) handle;

    [window makeKeyWindow];
  }

  return NULL;
}

static js_value_t *
bare_app_kit_window_make_main_window(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 1;
  js_value_t *argv[1];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  @autoreleasepool {
    NSWindow *window = (__bridge NSWindow *) handle;

    [window makeMainWindow];
  }

  return NULL;
}

static js_value_t *
bare_app_kit_window_make_key_and_order_front(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 1;
  js_value_t *argv[1];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  @autoreleasepool {
    NSWindow *window = (__bridge NSWindow *) handle;

    [window makeKeyAndOrderFront:nil];
  }

  return NULL;
}

static js_value_t *
bare_app_kit_window_order_back(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 1;
  js_value_t *argv[1];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  @autoreleasepool {
    NSWindow *window = (__bridge NSWindow *) handle;

    [window orderBack:nil];
  }

  return NULL;
}

static js_value_t *
bare_app_kit_window_order_front(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 1;
  js_value_t *argv[1];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  @autoreleasepool {
    NSWindow *window = (__bridge NSWindow *) handle;

    [window orderFront:nil];
  }

  return NULL;
}

static js_value_t *
bare_app_kit_window_order_out(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 1;
  js_value_t *argv[1];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  @autoreleasepool {
    NSWindow *window = (__bridge NSWindow *) handle;

    [window orderOut:nil];
  }

  return NULL;
}

static js_value_t *
bare_app_kit_window_miniaturize(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 1;
  js_value_t *argv[1];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  @autoreleasepool {
    NSWindow *window = (__bridge NSWindow *) handle;

    [window miniaturize:nil];
  }

  return NULL;
}

static js_value_t *
bare_app_kit_window_deminiaturize(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 1;
  js_value_t *argv[1];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  @autoreleasepool {
    NSWindow *window = (__bridge NSWindow *) handle;

    [window deminiaturize:nil];
  }

  return NULL;
}

static js_value_t *
bare_app_kit_window_zoom(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 1;
  js_value_t *argv[1];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  @autoreleasepool {
    NSWindow *window = (__bridge NSWindow *) handle;

    [window zoom:nil];
  }

  return NULL;
}

static js_value_t *
bare_app_kit_window_toggle_full_screen(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 1;
  js_value_t *argv[1];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  @autoreleasepool {
    NSWindow *window = (__bridge NSWindow *) handle;

    [window toggleFullScreen:nil];
  }

  return NULL;
}

static js_value_t *
bare_app_kit_window_display(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 1;
  js_value_t *argv[1];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  @autoreleasepool {
    NSWindow *window = (__bridge NSWindow *) handle;

    [window display];
  }

  return NULL;
}

static js_value_t *
bare_app_kit_window_invalidate_shadow(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 1;
  js_value_t *argv[1];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  @autoreleasepool {
    NSWindow *window = (__bridge NSWindow *) handle;

    [window invalidateShadow];
  }

  return NULL;
}

static js_value_t *
bare_app_kit_window_select_next_key_view(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 1;
  js_value_t *argv[1];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  @autoreleasepool {
    NSWindow *window = (__bridge NSWindow *) handle;

    [window selectNextKeyView:nil];
  }

  return NULL;
}

static js_value_t *
bare_app_kit_window_select_previous_key_view(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 1;
  js_value_t *argv[1];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  @autoreleasepool {
    NSWindow *window = (__bridge NSWindow *) handle;

    [window selectPreviousKeyView:nil];
  }

  return NULL;
}

static js_value_t *
bare_app_kit_window_set_frame(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 7;
  js_value_t *argv[7];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 7);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  double x;
  if (!bare_app_kit__read_double(env, argv[1], "x", &x)) return NULL;

  double y;
  if (!bare_app_kit__read_double(env, argv[2], "y", &y)) return NULL;

  double width;
  if (!bare_app_kit__read_double(env, argv[3], "width", &width)) return NULL;

  double height;
  if (!bare_app_kit__read_double(env, argv[4], "height", &height)) return NULL;

  bool display;
  if (!bare_app_kit__read_bool(env, argv[5], "display", &display)) return NULL;

  bool animate;
  if (!bare_app_kit__read_bool(env, argv[6], "animate", &animate)) return NULL;

  @autoreleasepool {
    NSWindow *window = (__bridge NSWindow *) handle;

    [window setFrame:NSMakeRect(x, y, width, height) display:display animate:animate];
  }

  return NULL;
}

static js_value_t *
bare_app_kit_window_set_frame_origin(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 3;
  js_value_t *argv[3];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 3);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  double x;
  if (!bare_app_kit__read_double(env, argv[1], "x", &x)) return NULL;

  double y;
  if (!bare_app_kit__read_double(env, argv[2], "y", &y)) return NULL;

  @autoreleasepool {
    NSWindow *window = (__bridge NSWindow *) handle;

    [window setFrameOrigin:NSMakePoint(x, y)];
  }

  return NULL;
}

static js_value_t *
bare_app_kit_window_set_frame_top_left_point(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 3;
  js_value_t *argv[3];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 3);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  double x;
  if (!bare_app_kit__read_double(env, argv[1], "x", &x)) return NULL;

  double y;
  if (!bare_app_kit__read_double(env, argv[2], "y", &y)) return NULL;

  @autoreleasepool {
    NSWindow *window = (__bridge NSWindow *) handle;

    [window setFrameTopLeftPoint:NSMakePoint(x, y)];
  }

  return NULL;
}

static js_value_t *
bare_app_kit_window_set_content_size(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 3;
  js_value_t *argv[3];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 3);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  double width;
  if (!bare_app_kit__read_double(env, argv[1], "width", &width)) return NULL;

  double height;
  if (!bare_app_kit__read_double(env, argv[2], "height", &height)) return NULL;

  @autoreleasepool {
    NSWindow *window = (__bridge NSWindow *) handle;

    [window setContentSize:NSMakeSize(width, height)];
  }

  return NULL;
}

static js_value_t *
bare_app_kit_window_make_first_responder(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 2;
  js_value_t *argv[2];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 2);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  id view;
  if (!bare_app_kit__read_nullable_object(env, registry, argv[1], "view", [NSResponder class], &view)) return NULL;

  js_value_t *result;

  @autoreleasepool {
    NSWindow *window = (__bridge NSWindow *) handle;

    err = js_get_boolean(env, [window makeFirstResponder:view], &result);
    assert(err == 0);
  }

  return result;
}

static js_value_t *
bare_app_kit_window_send_event(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 2;
  js_value_t *argv[2];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 2);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  void *event_handle;
  if (bare_foundation_read_type(env, registry, argv[1], "event", [NSEvent class], &event_handle) < 0) return NULL;

  NSEvent *event = (__bridge NSEvent *) event_handle;

  @autoreleasepool {
    NSWindow *window = (__bridge NSWindow *) handle;

    [window sendEvent:event];
  }

  return NULL;
}

static js_value_t *
bare_app_kit_window_set_frame_autosave_name(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 2;
  js_value_t *argv[2];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 2);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  NSString *name;
  if (!bare_app_kit__read_string(env, argv[1], "name", &name)) return NULL;

  js_value_t *result;

  @autoreleasepool {
    NSWindow *window = (__bridge NSWindow *) handle;

    err = js_get_boolean(env, [window setFrameAutosaveName:name], &result);
    assert(err == 0);
  }

  return result;
}

static js_value_t *
bare_app_kit_window_save_frame_using_name(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 2;
  js_value_t *argv[2];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 2);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  NSString *name;
  if (!bare_app_kit__read_string(env, argv[1], "name", &name)) return NULL;

  @autoreleasepool {
    NSWindow *window = (__bridge NSWindow *) handle;

    [window saveFrameUsingName:name];
  }

  return NULL;
}

static js_value_t *
bare_app_kit_window_set_frame_using_name(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 2;
  js_value_t *argv[2];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 2);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  NSString *name;
  if (!bare_app_kit__read_string(env, argv[1], "name", &name)) return NULL;

  js_value_t *result;

  @autoreleasepool {
    NSWindow *window = (__bridge NSWindow *) handle;

    err = js_get_boolean(env, [window setFrameUsingName:name], &result);
    assert(err == 0);
  }

  return result;
}

static js_value_t *
bare_app_kit_window_add_child_window(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 3;
  js_value_t *argv[3];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 3);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  void *child_handle;
  if (bare_foundation_read_type(env, registry, argv[1], "child", [NSWindow class], &child_handle) < 0) return NULL;

  NSWindow *child = (__bridge NSWindow *) child_handle;

  int32_t ordered;
  if (!bare_app_kit__read_int32(env, argv[2], "ordered", &ordered)) return NULL;

  @autoreleasepool {
    NSWindow *window = (__bridge NSWindow *) handle;

    [window addChildWindow:child ordered:ordered];
  }

  return NULL;
}

static js_value_t *
bare_app_kit_window_remove_child_window(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 2;
  js_value_t *argv[2];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 2);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  void *child_handle;
  if (bare_foundation_read_type(env, registry, argv[1], "child", [NSWindow class], &child_handle) < 0) return NULL;

  NSWindow *child = (__bridge NSWindow *) child_handle;

  @autoreleasepool {
    NSWindow *window = (__bridge NSWindow *) handle;

    [window removeChildWindow:child];
  }

  return NULL;
}

static js_value_t *
bare_app_kit_window_child_windows(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 1;
  js_value_t *argv[1];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  js_value_t *result;

  @autoreleasepool {
    NSWindow *window = (__bridge NSWindow *) handle;

    result = bare_app_kit__from_objects(env, registry, window.childWindows);
  }

  return result;
}
