use strict;
use warnings;
use HTTP::Daemon;
use HTTP::Status;
use FindBin qw($Bin);
chdir($Bin) or die "Can't chdir to $Bin: $!";

my $d = HTTP::Daemon->new(LocalPort => 8123, ReuseAddr => 1) or die "Can't bind: $!";
print "URL: ", $d->url, "\n";

my %types = (
  html => 'text/html', js => 'application/javascript', jsx => 'application/javascript',
  css => 'text/css', json => 'application/json', svg => 'image/svg+xml',
);

while (my $c = $d->accept) {
  while (my $r = $c->get_request) {
    my $path = $r->uri->path;
    $path = '/index.html' if $path eq '/';
    my $file = '.' . $path;
    if (-e $file && -f $file) {
      open(my $fh, '<:raw', $file) or do { $c->send_error(404); next; };
      local $/; my $content = <$fh>; close $fh;
      $file =~ /\.([a-zA-Z0-9]+)$/;
      my $ct = $types{lc($1 // '')} || 'application/octet-stream';
      my $res = HTTP::Response->new(200);
      $res->header('Content-Type' => $ct);
      $res->content($content);
      $c->send_response($res);
    } else {
      $c->send_error(404);
    }
  }
  $c->close;
  undef($c);
}
